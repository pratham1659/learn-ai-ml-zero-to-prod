const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function toDosTimestamp(date: Date): { time: number; dosDate: number } {
  const year = Math.max(1980, date.getFullYear());
  const time =
    ((date.getHours() & 0x1f) << 11) |
    ((date.getMinutes() & 0x3f) << 5) |
    ((Math.floor(date.getSeconds() / 2)) & 0x1f);
  const dosDate =
    (((year - 1980) & 0x7f) << 9) |
    (((date.getMonth() + 1) & 0x0f) << 5) |
    (date.getDate() & 0x1f);
  return { time, dosDate };
}

export function formatZipTimestamp(date = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}` +
    `-${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}`
  );
}

/** Creates a standards-compliant single-file ZIP blob (STORE method, zero deps). */
export function createSingleFileZip(innerFilename: string, content: string, date = new Date()): Blob {
  const encoder = new TextEncoder();
  const nameBytes = encoder.encode(innerFilename);
  const dataBytes = encoder.encode(content);
  const checksum = crc32(dataBytes);
  const { time, dosDate } = toDosTimestamp(date);

  const localHeaderLen = 30 + nameBytes.length;
  const centralHeaderLen = 46 + nameBytes.length;
  const endRecordLen = 22;
  const totalLen = localHeaderLen + dataBytes.length + centralHeaderLen + endRecordLen;

  const buffer = new ArrayBuffer(totalLen);
  const view = new DataView(buffer);
  const out = new Uint8Array(buffer);

  // Local file header
  let p = 0;
  view.setUint32(p, 0x04034b50, true); p += 4;
  view.setUint16(p, 20, true); p += 2; // version needed
  view.setUint16(p, 0x0800, true); p += 2; // UTF-8 filename flag
  view.setUint16(p, 0, true); p += 2; // method 0 (STORE)
  view.setUint16(p, time, true); p += 2;
  view.setUint16(p, dosDate, true); p += 2;
  view.setUint32(p, checksum, true); p += 4;
  view.setUint32(p, dataBytes.length, true); p += 4;
  view.setUint32(p, dataBytes.length, true); p += 4;
  view.setUint16(p, nameBytes.length, true); p += 2;
  view.setUint16(p, 0, true); p += 2; // extra length
  out.set(nameBytes, p); p += nameBytes.length;
  out.set(dataBytes, p); p += dataBytes.length;

  // Central directory header
  const centralOffset = p;
  view.setUint32(p, 0x02014b50, true); p += 4;
  view.setUint16(p, 20, true); p += 2; // version made by
  view.setUint16(p, 20, true); p += 2; // version needed
  view.setUint16(p, 0x0800, true); p += 2; // UTF-8 flag
  view.setUint16(p, 0, true); p += 2; // STORE
  view.setUint16(p, time, true); p += 2;
  view.setUint16(p, dosDate, true); p += 2;
  view.setUint32(p, checksum, true); p += 4;
  view.setUint32(p, dataBytes.length, true); p += 4;
  view.setUint32(p, dataBytes.length, true); p += 4;
  view.setUint16(p, nameBytes.length, true); p += 2;
  view.setUint16(p, 0, true); p += 2; // extra len
  view.setUint16(p, 0, true); p += 2; // comment len
  view.setUint16(p, 0, true); p += 2; // disk start
  view.setUint16(p, 0, true); p += 2; // internal attrs
  view.setUint32(p, 0, true); p += 4; // external attrs
  view.setUint32(p, 0, true); p += 4; // local header offset
  out.set(nameBytes, p); p += nameBytes.length;

  // End of central directory
  view.setUint32(p, 0x06054b50, true); p += 4;
  view.setUint16(p, 0, true); p += 2;
  view.setUint16(p, 0, true); p += 2;
  view.setUint16(p, 1, true); p += 2;
  view.setUint16(p, 1, true); p += 2;
  view.setUint32(p, centralHeaderLen, true); p += 4;
  view.setUint32(p, centralOffset, true); p += 4;
  view.setUint16(p, 0, true); // comment len

  return new Blob([buffer], { type: 'application/zip' });
}

/** Extracts the first .json file from a ZIP (supports STORE and raw DEFLATE). */
export async function readJsonFromZip(file: File): Promise<string> {
  const bytes = new Uint8Array(await file.arrayBuffer());
  const view = new DataView(bytes.buffer);
  const decoder = new TextDecoder();

  let offset = 0;
  while (offset + 30 <= bytes.length) {
    const sig = view.getUint32(offset, true);
    if (sig !== 0x04034b50) break;

    const method = view.getUint16(offset + 8, true);
    const compressedSize = view.getUint32(offset + 18, true);
    const nameLen = view.getUint16(offset + 26, true);
    const extraLen = view.getUint16(offset + 28, true);
    const nameStart = offset + 30;
    const dataStart = nameStart + nameLen + extraLen;
    const name = decoder.decode(bytes.subarray(nameStart, nameStart + nameLen));
    const entryData = bytes.subarray(dataStart, dataStart + compressedSize);

    if (name.toLowerCase().endsWith('.json')) {
      if (method === 0) {
        return decoder.decode(entryData);
      }
      if (method === 8 && typeof DecompressionStream !== 'undefined') {
        const stream = new Blob([entryData]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
        return await new Response(stream).text();
      }
      throw new Error('Unsupported ZIP compression method.');
    }

    offset = dataStart + compressedSize;
  }

  throw new Error('No .json progress file found inside the ZIP archive.');
}
