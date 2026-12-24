import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'multimodal_lab.py', snippet: '' };

function makeMmLesson(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'genai-multimodal-labs',
    order,
    title,
    shortTitle,
    duration: blogDoc.readTime,
    tagline,
    analogy: { title: blogDoc.sectionLabel, body: tagline },
    keyTakeaways: [],
    nodes: [],
    edges: [],
    steps: [],
    code: blogDoc.code ?? EMPTY_CODE,
    quiz: {
      question: `Review check for ${shortTitle}`,
      options: ['Read complete'],
      correctIndex: 0,
      explanation: tagline,
    },
    blogDoc,
  };
}

export const genaiMultimodalLabsModule: Module = {
  id: 'genai-multimodal-labs',
  order: 13,
  title: 'Multimodal AI Labs',
  shortTitle: 'Multimodal Labs',
  description:
    'Read a timetable image, listen to a voice question, and return the cited cell: pixels, ViT patches, OCR, CLIP, VLMs, diffusion, audio spectrograms, ASR, TTS, multimodal RAG, and voice capstone.',
  tone: 'sage',
  lessons: [
    makeMmLesson(
      'genai-mm-01-what-is-multimodal',
      1,
      'What does multimodal mean?',
      'Lab 01 · Multimodal',
      'Combine image, audio, and text pipelines to locate the right row and column in a campus library timetable.',
      {
        sectionLabel: 'Multimodal AI Labs',
        difficulty: 'Intermediate',
        readTime: '4 min read',
        definition:
          'A modality is a form of information, such as text, an image or sound. A multimodal system combines more than one form to solve a task.',
        leadParagraphs: [
          'Imagine a student sends a photograph of a library timetable and asks a question by voice. The picture contains several possible answers. The recording tells us which row and column to use. Without the picture we lack the timetable. Without the question we do not know what to look up.',
        ],
        callout: {
          kind: 'note',
          title: 'Jupyter setup · Ask a timetable by voice',
          body: 'Install %pip install numpy pymupdf. For optional offline English speech recognition use %pip install pocketsphinx==5.0.4 with Python 3.11 or 3.12. Tesseract is optional for OCR. Restart the kernel after installation. The main path needs no paid API or model download.',
        },
        table: {
          headers: ['DAY', 'OPEN', 'CLOSE'],
          rows: [
            ['Monday', '9 AM', '6 PM'],
            ['Friday', '9 AM', '4 PM'],
            ['Saturday', '10 AM', '2 PM'],
          ],
        },
        richBlocks: [
          { type: 'h2', text: 'Follow the evidence', id: 'mm01-evidence' },
          {
            type: 'p',
            text: 'Earlier labs taught you to retrieve passages, connect operations into a workflow, and let a controller choose the next action. This module changes what those operations can read: a speech recogniser can supply the question and an image reader can supply the evidence. A simple rule can then select the answer.',
          },
          {
            type: 'p',
            text: 'A single vision-language model can also accept a picture and a text question together. A pipeline of specialised programs is useful for this exercise because you can inspect every intermediate result. The capstone uses that approach.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'mm01-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Does a PDF count as a modality?',
            blocks: [
              {
                type: 'p',
                text: 'PDF is a container. It can hold selectable text, scanned pages, drawings and tables. Inspect the page before choosing a reader. Two PDFs can require different extraction methods.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Build a fictional PDF with a selectable text layer and render the same page to pixels.',
          },
        ],
        code: {
          filename: 'mm01_build_timetable_pdf.py',
          label: 'Lab 01 · Timetable PDF & PNG',
          snippet: `import fitz, io, re, shutil, subprocess, wave, base64
import numpy as np
from IPython.display import display, Image, Audio
pdf = fitz.open()
page = pdf.new_page(width=420,height=210)
page.insert_text((24,36),"CAMPUS LIBRARY",fontsize=22,fontname="hebo")
rows = [("DAY","OPEN","CLOSE"),("Monday","9 AM","6 PM"),
        ("Friday","9 AM","4 PM"),("Saturday","10 AM","2 PM")]
for i,row in enumerate(rows):
    for x,value in zip((24,180,300),row):
        page.insert_text((x,76+36*i),value,fontsize=16,fontname="hebo" if i==0 else "helv")
png = page.get_pixmap(matrix=fitz.Matrix(2,2),alpha=False).tobytes("png")
display(Image(data=png,width=520))
print("PDF text:",page.get_text().splitlines()[:4])

# Expected Output:
# PDF text: ['CAMPUS LIBRARY', 'DAY', 'OPEN', 'CLOSE']`,
          note: 'Builds both a selectable-text PDF and a pixel PNG so later labs can compare direct extraction vs OCR.',
        },
      }
    ),
    makeMmLesson(
      'genai-mm-02-image-pixels',
      2,
      'How does a computer see an image?',
      'Lab 02 · Pixels & Tensors',
      'Inspect RGB pixel values, H×W×C vs batch-first N×C×H×W tensors, normalization, and PNG compression vs RAM.',
      {
        sectionLabel: 'Multimodal AI Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'A digital image is a grid of pixels. In an RGB image, each location has three numbers describing red, green and blue intensity.',
        leadParagraphs: [
          'Look at the blank margin in the notice. A white pixel is [255, 255, 255] when using eight bits per channel. A black letter contains values near [0, 0, 0]. Grey pixels around its edges make the curve look smooth.',
        ],
        richBlocks: [
          { type: 'h2', text: 'Read a tensor shape', id: 'mm02-shape' },
          {
            type: 'p',
            text: 'Our page is 420 by 210 points. Rendering at twice that resolution gives 840 columns and 420 rows. A NumPy array stores this as [420, 840, 3]. It contains 420 × 840 × 3 = 1,058,400 channel values. Model code may put channels first and add a batch axis, giving [1, 3, 420, 840].',
          },
          {
            type: 'p',
            text: 'Dividing by 255 changes the range to zero through one. A pretrained model may also require specific means, standard deviations and a particular resize operation. Follow its processor rather than normalising the same input twice.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'mm02-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Why does the PNG file occupy less space than the raw array?',
            blocks: [
              {
                type: 'p',
                text: 'PNG compresses repeated patterns such as the white background. A model normally receives a decoded tensor. File size alone therefore says little about the memory needed for inference.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Inspect the margin and batch shape. Change the zoom factor in Lab 01 and rerun to see how pixel count changes.',
          },
        ],
        code: {
          filename: 'mm02_image_tensor.py',
          label: 'Lab 02 · RGB → Batch Tensor',
          snippet: `pix = fitz.Pixmap(png)
rgb = np.frombuffer(pix.samples,dtype=np.uint8).reshape(pix.height,pix.width,pix.n)
print("Shape:",rgb.shape, "margin:",rgb[0,0].tolist())
batch = (rgb.astype("float32")/255).transpose(2,0,1)[None,...]
print(batch.shape, "bytes:",batch.nbytes)

# Expected Output:
# Shape: (420, 840, 3) margin: [255, 255, 255]
# (1, 3, 420, 840) bytes: 4233600`,
        },
      }
    ),
    makeMmLesson(
      'genai-mm-03-vit-patches',
      3,
      'How does a vision transformer read patches?',
      'Lab 03 · ViT Patches',
      'Partition images into square patches, see why small text blurs at 224 px, and calculate quadratic attention pairs.',
      {
        sectionLabel: 'Multimodal AI Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'A patch is a small block of pixels. A vision transformer turns patches into vectors, adds information about where they came from and uses attention to share information between them.',
        leadParagraphs: [
          'Suppose a square image is 224 pixels wide and the patch width is 16. There are 14 patches along each side and 196 altogether. Each RGB patch contains 16 × 16 × 3 = 768 numbers before projection. A learned projection converts that list into one vector of the model’s chosen width.',
        ],
        widget: 'vit-patch-calc',
        richBlocks: [
          { type: 'h2', text: 'Why small writing is difficult', id: 'mm03-small' },
          {
            type: 'p',
            text: 'Shrinking a full page to 224 pixels may turn the difference between 4 and 6 into a few blurred pixels. Smaller patches preserve more positions, but more positions also increase attention work. With standard full attention, doubling both image dimensions at a fixed patch size produces four times as many patches and roughly sixteen times as many pairwise scores.',
          },
          {
            type: 'p',
            text: 'The lab counts dark pixels in each region. It demonstrates partitioning only. A trained vision transformer learns many features instead of using a single brightness statistic.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'mm03-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Is an image patch the same as a text token?',
            blocks: [
              {
                type: 'p',
                text: 'Both can become sequence positions for attention. A patch starts as pixels, while a text token starts as a vocabulary entry. Their encoders build compatible numerical representations.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Split this notice into 42-pixel squares. Each number below is the fraction of dark pixels in one patch.',
          },
        ],
        code: {
          filename: 'mm03_patches.py',
          label: 'Lab 03 · 42px Patch Grid',
          snippet: `size = 42
h,w = rgb.shape[:2]
H,W = h//size,w//size
tiles = rgb[:H*size,:W*size].reshape(H,size,W,size,3).transpose(0,2,1,3,4)
ink = (tiles.mean(axis=-1)<150).mean(axis=(2,3))
print("Patch tensor:", tiles.shape)
print("Darkest patch row and column:",tuple(map(int,np.unravel_index(ink.argmax(),ink.shape))))
print("Top row:",ink[0].round(2))

# Expected Output:
# Patch tensor: (10, 20, 42, 42, 3)
# Darkest patch row and column: (1, 7)
# Top row: [0.   0.02 0.02 0.03 0.02 0.02 0.01 0.04 0.02 0.03 0.02 0.   0.   0.
#  0.   0.   0.   0.   0.   0.  ]`,
        },
      }
    ),
    makeMmLesson(
      'genai-mm-04-ocr',
      4,
      'When do I use OCR?',
      'Lab 04 · OCR vs PDF Text',
      'Choose direct extraction vs Tesseract OCR, preserve Friday row/column alignment, and verify digits against ground truth.',
      {
        sectionLabel: 'Multimodal AI Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'Optical character recognition (OCR) converts pixels containing writing into machine-readable characters. Direct PDF extraction reads characters already stored in a PDF.',
        leadParagraphs: [
          'The PDF in Lab 01 has an embedded text layer. The PNG rendering contains only pixels. Reading the original PDF text is fast. The PNG requires OCR or a vision model. A scanned PDF can also contain only pixels despite its file extension.',
        ],
        richBlocks: [
          {
            type: 'flow',
            steps: ['Page', 'Check text layer', 'Extract or OCR', 'Recover rows', 'Verify cells'],
            details: [
              'Inspect whether the PDF contains selectable characters or scanned pixels.',
              'Skip OCR if a clean embedded text layer is already present.',
              'Run Tesseract (brew install tesseract) or a vision reader for pixel-only pages.',
              'Keep DAY, OPEN, and CLOSE aligned on each row.',
              'Compare critical digits and headers against a verified sample.',
            ],
          },
          { type: 'h2', text: 'The Friday problem', id: 'mm04-friday' },
          {
            type: 'p',
            text: 'The numbers 9 AM, 6 PM and 4 PM all occur in the picture. A bag of recognised words loses their relationships. Preserve a row with its headers. The useful evidence is Friday → OPEN 9 AM → CLOSE 4 PM. A result that shifts one column can be wrong even if OCR recognised every digit.',
          },
          {
            type: 'p',
            text: 'The code calls the local Tesseract program if available (on macOS: brew install tesseract). If skipped, it uses the PDF text layer and reports that choice. The fallback cannot read an arbitrary scanned document.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'mm04-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — How do you check OCR quality for a timetable?',
            blocks: [
              {
                type: 'p',
                text: 'Compare the extracted day and time pairs against a small hand-verified set. Track incorrect digits and swapped columns separately. A high overall character score may conceal a single critical time error.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Compare the raw OCR text with the original PDF text. The pattern below is specific to our English timetable.',
          },
        ],
        code: {
          filename: 'mm04_ocr_rows.py',
          label: 'Lab 04 · OCR vs Digital PDF',
          snippet: `def read_rows(text):
    pattern = r"(?i)\\b(Monday|Friday|Saturday)\\s+(\\d{1,2}\\s*AM)\\s+(\\d{1,2}\\s*PM)\\b"
    def clean(t):
        return re.sub(r"\\s*([AP]M)$",r" \\1",t.upper())
    return {d.title():(clean(a),clean(b)) for d,a,b in re.findall(pattern,text)}

digital = read_rows(page.get_text())
ocr = {}
if shutil.which("tesseract"):
    proc = subprocess.run(["tesseract","stdin","stdout","--psm","6","-l","eng"],
                          input=png,capture_output=True,timeout=30)
    text = proc.stdout.decode()
    print("OCR:",text)
    ocr = read_rows(text)
print("PDF:",digital)
assert digital == {d:(a,b) for d,a,b in rows[1:]}
source = "verified OCR" if ocr==digital else "PDF text layer"
table = ocr if ocr==digital else digital
print("Selected:",source)

# Expected Output:
# OCR: CAMPUS LIBRARY
#
# DAY OPEN CLOSE
# Monday 9 AM 6 PM
# Friday 9 AM 4PM
# Saturday 10 AM 2PM
#
# PDF: {'Monday': ('9 AM', '6 PM'), 'Friday': ('9 AM', '4 PM'), 'Saturday': ('10 AM', '2 PM')}
# Selected: verified OCR`,
        },
      }
    ),
    makeMmLesson(
      'genai-mm-05-clip',
      5,
      'How can an image match a sentence?',
      'Lab 05 · CLIP Matching',
      'Align image and text encoders in one shared vector space for zero-shot ranking via cosine similarity.',
      {
        sectionLabel: 'Multimodal AI Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'CLIP is a contrastive vision-language model. It learns to place related images and captions near each other in a shared vector space.',
        leadParagraphs: [
          'Imagine training with a photograph of shelves paired with “library books” and a photograph of a bus paired with “city transport”. The image encoder turns each image into a vector. The text encoder does the same for the captions. The training objective favours correct pairs over mismatched pairs in a batch.',
        ],
        richBlocks: [
          {
            type: 'bars',
            title: 'Illustrative cosine similarity',
            items: [
              { label: 'Opening hours · 0.949', pct: 100 },
              { label: 'Map · 0.447', pct: 47.1 },
              { label: 'Sports field · 0', pct: 0 },
            ],
          },
          { type: 'h2', text: 'A hand calculation', id: 'mm05-calc' },
          {
            type: 'p',
            text: 'Suppose the notice has vector [1, 0]. The caption “opening hours” has [3, 1]. Their dot product is 3. Divide by the two vector lengths to get 3 ÷ √10 ≈ 0.949. The caption “sports field” with [0, 1] scores zero. The vectors here are invented for arithmetic. An actual encoder learns many coordinates.',
          },
          {
            type: 'p',
            text: 'Matching against candidate captions without training a new classifier for those labels is a form of zero-shot classification. The winner depends on the candidates. A high similarity for “opening hours” does not prove that Friday closes at 4 PM. Use the actual row for that.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'mm05-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Why not compare a CLIP image vector with any text embedding of the same length?',
            blocks: [
              {
                type: 'p',
                text: 'Two encoders can use different coordinate systems. Equal dimensions only make the arithmetic possible. A meaningful comparison requires representations trained or aligned to share a space.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Rank three descriptions below. Change the direction of the query vector to see the ranking change.',
          },
        ],
        code: {
          filename: 'mm05_clip_cosine.py',
          label: 'Lab 05 · Shared Space Ranking',
          snippet: `image_vec = np.array([1.,0.])
labels = {"opening hours":[3,1],"map":[1,2],"sports field":[0,1]}
def cosine(x,y):
    norm = np.linalg.norm(x)*np.linalg.norm(y)
    if not norm: raise ValueError("Zero vector has no direction")
    return float(np.dot(x,y)/norm)
print(sorted(((round(cosine(image_vec,v),3),k) for k,v in labels.items()),reverse=True))

# Expected Output:
# [(0.949, 'opening hours'), (0.447, 'map'), (0.0, 'sports field')]`,
        },
        crossLink: {
          label: 'Cosine Geometry Lab',
          description: 'Explore angles and cosine similarity interactively.',
          lessonId: 'genai-m3-l2-cosine',
        },
      }
    ),
    makeMmLesson(
      'genai-mm-06-vlm',
      6,
      'How does a vision-language model answer a question?',
      'Lab 06 · Vision-Language Models',
      'Bridge visual features into a language decoder and know when deterministic OCR + code beats a VLM.',
      {
        sectionLabel: 'Multimodal AI Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'A vision-language model (VLM) processes visual information together with language. A generative VLM can write an answer conditioned on both the image and the question.',
        leadParagraphs: [
          'A common architecture has a vision encoder, a connector that adapts visual features to the language model and a language decoder that produces the response. Other designs use cross-attention to let the decoder read visual features. Text and pixels do not have to use the same tokenizer.',
        ],
        richBlocks: [
          {
            type: 'flow',
            steps: ['Image features', 'Connector', 'Question plus visual context', 'Decoder', 'Answer'],
            details: [
              'Vision encoder converts patches into visual feature vectors.',
              'Projection/connector adapts visual vectors into the LLM’s dimension.',
              'Combines prompt text tokens with visual context.',
              'Language decoder attends to both text and visual signals.',
              'Generates a grounded natural-language answer.',
            ],
          },
          { type: 'h2', text: 'Try two questions about one image', id: 'mm06-compare' },
          {
            type: 'p',
            text: '“What is the title?” requires reading the heading. “Which day closes earliest?” requires locating each closing time and comparing them. A fluent answer can still mix up OPEN and CLOSE. Ask for the day and supporting cell, then verify both.',
          },
          {
            type: 'p',
            text: 'The code below demonstrates the comparison with deterministic logic over the extracted table. It is a reference answer for evaluating a VLM.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'mm06-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — When would you prefer OCR plus code over a VLM?',
            blocks: [
              {
                type: 'p',
                text: 'For consistent tables and exact comparisons, explicit parsing makes errors easier to locate. A VLM can help when the task depends on diagrams, visual context or varied layouts. Evaluate both on the same examples.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Find the earliest closing day. Parse times before comparing, because sorting time strings alphabetically can give the wrong order.',
          },
        ],
        code: {
          filename: 'mm06_earliest_close.py',
          label: 'Lab 06 · Deterministic Reference',
          snippet: `from datetime import datetime
def as_hour(value):
    return datetime.strptime(value,"%I %p").hour
earliest = min(table,key=lambda day:as_hour(table[day][1]))
print("Evidence:",{d:v[1] for d,v in table.items()})
print("Earliest:",earliest,table[earliest][1])

# Expected Output:
# Evidence: {'Monday': '6 PM', 'Friday': '4 PM', 'Saturday': '2 PM'}
# Earliest: Saturday 2 PM`,
        },
      }
    ),
    makeMmLesson(
      'genai-mm-07-diffusion',
      7,
      'How does diffusion generate an image?',
      'Lab 07 · Diffusion Models',
      'Trace forward noise mixing and reverse denoising reconstruction error across signal levels.',
      {
        sectionLabel: 'Multimodal AI Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'A diffusion model learns how to remove noise from corrupted examples. During generation, a sampler repeatedly uses learned predictions to turn a noisy starting point into an image.',
        leadParagraphs: [
          'Imagine a black square on a white sheet. Add a little random variation to every pixel. With enough noise, the square becomes hard to distinguish. In training, the system knows which noise was added and at what step. It can compare its prediction with the training target.',
        ],
        widget: 'diffusion-noise-demo',
        richBlocks: [
          { type: 'h2', text: 'What makes the reverse direction difficult?', id: 'mm07-reverse' },
          {
            type: 'p',
            text: 'Take a clean value of 0.8, a noise value of −0.5 and a signal share of 0.64. One simplified forward step gives √0.64 × 0.8 + √0.36 × (−0.5) = 0.34. Given only 0.34, many combinations could explain it. The model learns plausible patterns from many examples.',
          },
          {
            type: 'p',
            text: 'Text conditioning steers generation toward a description. In latent diffusion an encoder first compresses images into a smaller representation. The denoising model works there and a decoder returns to pixels. This lab uses tiny arrays and known noise to demonstrate the arithmetic. No image generator is trained.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'mm07-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Why does the same prompt produce different pictures?',
            blocks: [
              {
                type: 'p',
                text: 'The initial noise can differ. The seed controls a source of randomness. The sampler, number of steps, model weights and hardware can also affect the result.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Run the forward equation with known noise, then deliberately use a poor noise estimate (0.8 × noise). Compare reconstruction errors.',
          },
        ],
        code: {
          filename: 'mm07_diffusion_math.py',
          label: 'Lab 07 · Forward & Recovery',
          snippet: `rng = np.random.default_rng(21)
clean = np.zeros((8,8))
clean[2:6,2:6] = 1
noise = rng.normal(size=clean.shape)
for a in [0.9,0.64,0.1]:
    noisy = np.sqrt(a)*clean + np.sqrt(1-a)*noise
    def recover(estimate):
        return (noisy-np.sqrt(1-a)*estimate)/np.sqrt(a)
    for label,estimate in [("known",noise),("approximate",0.8*noise)]:
        print(a,label,round(float(np.mean((recover(estimate)-clean)**2)),5))

# Expected Output:
# 0.9 known 0.0
# 0.9 approximate 0.00401
# 0.64 known 0.0
# 0.64 approximate 0.02032
# 0.1 known 0.0
# 0.1 approximate 0.32505`,
        },
      }
    ),
    makeMmLesson(
      'genai-mm-08-audio-numbers',
      8,
      'How does audio become numbers?',
      'Lab 08 · Audio & Spectrograms',
      'Understand 16 kHz mono PCM waveforms, 25 ms framing with 10 ms hop, FFT spectrograms, and mel bands.',
      {
        sectionLabel: 'Multimodal AI Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'Digital audio stores a sequence of measurements of a sound wave. Sample rate tells us how many measurements are taken each second. Bit depth describes the precision of each stored sample.',
        leadParagraphs: [
          'The notebook’s embedded question is a synthetic voice clip recorded as mono PCM at 16,000 samples per second with 16 bits per sample. One second of its raw audio uses 16,000 × 2 = 32,000 bytes. A WAV file also contains header information.',
        ],
        richBlocks: [
          { type: 'h2', text: 'Time domain and frequency domain', id: 'mm08-domains' },
          {
            type: 'p',
            text: 'A waveform shows how amplitude changes with time. A spectrum shows which frequencies contribute to a short piece of audio. A spectrogram repeats that analysis across many short windows, displaying time on one axis and frequency on the other. Many speech systems use a representation that groups frequencies into mel bands.',
          },
          {
            type: 'p',
            text: 'A 25-millisecond frame at 16 kHz contains 400 samples. A 10-millisecond hop moves forward by 160 samples. Neighbouring frames overlap, preserving changes that occur across boundaries.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'mm08-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — What happens if I play 16 kHz samples as 8 kHz without resampling?',
            blocks: [
              {
                type: 'p',
                text: 'The same samples take twice as long to play, and the pitch drops. Resampling calculates a new sequence for the desired rate while preserving the intended duration.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Compare the frame count and measured duration on the 2.56-second WAV sample.',
          },
        ],
        code: {
          filename: 'mm08_spectrogram.py',
          label: 'Lab 08 · Framing & FFT',
          snippet: `with wave.open(io.BytesIO(audio_bytes),"rb") as wav:
    rate = wav.getframerate()
    raw = wav.readframes(wav.getnframes())
signal = np.frombuffer(raw,dtype="<i2").astype(float)/32768
frames = np.lib.stride_tricks.sliding_window_view(signal,400)[::160]
spectrum = np.abs(np.fft.rfft(frames*np.hanning(400),axis=1))
print(rate, "Hz,",round(len(signal)/rate,2),"seconds")
print("Frames by frequency bins:",spectrum.shape)
display(Audio(data=audio_bytes))

# Expected Output:
# 16000 Hz, 2.56 seconds
# Frames by frequency bins: (254, 201)
# <IPython.lib.display.Audio object>`,
        },
      }
    ),
    makeMmLesson(
      'genai-mm-09-asr',
      9,
      'How does speech recognition work?',
      'Lab 09 · Speech Recognition (ASR)',
      'Trace WAV → features → decoding → transcript, contrast JSGF grammar vs Whisper, and calculate Word Error Rate.',
      {
        sectionLabel: 'Multimodal AI Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'Automatic speech recognition (ASR) maps a sound recording to a sequence of words. A recogniser can use both acoustic evidence and constraints on which word sequences are likely.',
        leadParagraphs: [
          'Listen to the last word in the question. It tells us the row. The verb open or close tells us the column. Changing either word changes the answer. A transcript can therefore look nearly correct yet produce the wrong time.',
        ],
        richBlocks: [
          {
            type: 'flow',
            steps: ['WAV samples', 'Acoustic features', 'Word decoding', 'Transcript', 'Day and action'],
            details: [
              '16 kHz mono PCM waveform.',
              'Short overlapping frames converted to spectral/mel features.',
              'Constrained JSGF grammar (PocketSphinx) or open-vocabulary model (Whisper).',
              'Text string like “when does the library close on friday”.',
              'Extracts day (row) and action (column) for timetable lookup.',
            ],
          },
          {
            type: 'p',
            text: 'The optional PocketSphinx lab uses a grammar with three weekdays and two actions. There are six possible questions. This makes the exercise small enough to run locally. A grammar can force an unrelated sound toward an allowed choice. It is unsuitable for general dictation. An open-vocabulary model such as Whisper is a different option for unrestricted recordings.',
          },
          { type: 'h2', text: 'How to measure mistakes', id: 'mm09-wer' },
          {
            type: 'p',
            text: 'Word error rate counts substitutions, deletions and insertions divided by the reference word count. Replacing Friday with Monday is one error in seven words, about 14.3%. The answer would still be wrong. Also check whether the extracted day and action match.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'mm09-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Why keep a reference transcript?',
            blocks: [
              {
                type: 'p',
                text: 'It lets you test the answer logic even without the recogniser and separate an audio error from an incorrect lookup. Never label a supplied transcript as a live prediction.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Install pocketsphinx for real offline recognition. Otherwise the lab reports that it uses the supplied transcript.',
          },
        ],
        code: {
          filename: 'mm09_pocketsphinx.py',
          label: 'Lab 09 · Offline ASR',
          snippet: `reference = "when does the library close on friday"
transcript = reference
speech_source = "reference transcript"
try:
    from pocketsphinx import Decoder
except (ImportError,OSError):
    print("Optional recogniser unavailable")
else:
    decoder = Decoder(samprate=rate,loglevel="ERROR")
    grammar = "#JSGF V1.0; grammar hours; public <request> = when does the library (open | close) on (monday | friday | saturday);"
    decoder.add_jsgf_string("hours",grammar)
    decoder.activate_search("hours")
    decoder.start_utt()
    decoder.process_raw(raw,False,True)
    decoder.end_utt()
    hyp = decoder.hyp()
    transcript = hyp.hypstr if hyp else ""
    speech_source = "PocketSphinx"
print(speech_source,transcript)
print("Exact transcript match:",transcript==reference)

# Expected Output:
# PocketSphinx when does the library close on friday
# Exact transcript match: True`,
        },
      }
    ),
    makeMmLesson(
      'genai-mm-10-tts',
      10,
      'How does text become speech?',
      'Lab 10 · Text-to-Speech (TTS)',
      'Expand abbreviations before pronunciation, map acoustics through a vocoder, and test opt-in macOS say playback.',
      {
        sectionLabel: 'Multimodal AI Labs',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        definition:
          'Text-to-speech (TTS) turns written language into an audio waveform. Its input is text and its output is sound. ASR works in the other direction.',
        leadParagraphs: [
          'Consider “Fri. 4 PM”. A speech system benefits from expanding it into “Friday at four in the afternoon.” Pronunciation processing maps words to sounds. A common neural design predicts an acoustic representation, then a vocoder synthesises the waveform. Other systems produce audio more directly.',
        ],
        richBlocks: [
          { type: 'h2', text: 'Use the Mac’s installed voice', id: 'mm10-say' },
          {
            type: 'p',
            text: 'The code below can speak the verified answer with the macOS say command. Playback is opt-in. It runs on the computer hosting the Jupyter kernel. In a cloud notebook, your Mac’s speech command may be unavailable. The exercise always prints the sentence first.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'mm10-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — How would you evaluate a spoken assistant?',
            blocks: [
              {
                type: 'p',
                text: 'Measure whether it understood the question, whether the returned fact is correct, whether the spoken words are intelligible and how long the reply took. A pleasant voice cannot compensate for a wrong time.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Leave SPEAK off until you check the sentence. On your Mac, set it to True to hear the response.',
          },
        ],
        code: {
          filename: 'mm10_tts.py',
          label: 'Lab 10 · Opt-In Playback',
          snippet: `SPEAK = False
def speak(sentence):
    print(sentence)
    if SPEAK:
        if shutil.which("say"):
            subprocess.run(["say",sentence],check=True)
        else:
            print("macOS say unavailable on this kernel.")
speak("The library closes at four P M on Friday.")

# Expected Output:
# The library closes at four P M on Friday.`,
        },
      }
    ),
    makeMmLesson(
      'genai-mm-11-multimodal-rag',
      11,
      'How does multimodal RAG preserve evidence?',
      'Lab 11 · Multimodal RAG',
      'Keep edition, page, row, and column metadata intact across conflicting handbooks and notices.',
      {
        sectionLabel: 'Multimodal AI Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'Multimodal retrieval-augmented generation finds relevant evidence across formats and supplies it to an answer generator. Evidence can include a page image, a row, a caption or a timestamped transcript.',
        leadParagraphs: [
          'Imagine the old handbook says “Weekdays until 6 PM” and the new timetable gives Friday its own exception. Both passages are related to the query. You need the current edition and the Friday row. Document identity, page, row, column and version help distinguish them.',
        ],
        richBlocks: [
          {
            type: 'tree',
            variant: 'branches',
            root: {
              title: 'Find the closing time',
              note: 'Hybrid designs retrieve the image/page first and then inspect the exact row or digits.',
              highlight: true,
              children: [
                { title: 'Voice → transcript', note: 'Friday + close' },
                { title: 'Notice → structured evidence', note: 'Edition 2 · Friday · OPEN 9 AM · CLOSE 4 PM' },
                { title: 'Join on day → select column', note: '4 PM · page 1' },
              ],
            },
          },
          {
            type: 'p',
            text: 'One design turns each modality into searchable text. OCR, captions and transcripts can then share a text index. A second design searches aligned text and image vectors. The first can lose layout. The second may find the right picture without reading its smallest digits. A hybrid system can retrieve the picture and then inspect the exact row.',
          },
          {
            type: 'p',
            text: 'This lab implements the retrieval and evidence-selection stages using metadata. Lab 12 formats a deterministic reply. A production RAG system could pass the selected evidence into a generator and verify its claims before playback.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'mm11-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — How would you cite a spoken or visual source?',
            blocks: [
              {
                type: 'p',
                text: 'Include a stable file ID and page or time range. For a table, preserve the row and column. Keeping the original evidence lets the reader verify a specific answer.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Add an older Friday record and demonstrate why filtering on edition matters. Try edition 1 to see the conflict.',
          },
        ],
        code: {
          filename: 'mm11_multimodal_retrieve.py',
          label: 'Lab 11 · Edition Filter',
          snippet: `records = [{"source":"old handbook","page":4,"day":"Friday","edition":1,
            "open":"9 AM","close":"6 PM"}]
for day,(opening,closing) in table.items():
    records.append({"source":"campus notice","page":1,"day":day,"edition":2,
                    "open":opening,"close":closing})

def retrieve(day,edition=2):
    return [r for r in records if r["day"]==day and r["edition"]==edition]

for edition in [1,2]:
    print(retrieve("Friday",edition))

# Expected Output:
# [{'source': 'old handbook', 'page': 4, 'day': 'Friday', 'edition': 1, 'open': '9 AM', 'close': '6 PM'}]
# [{'source': 'campus notice', 'page': 1, 'day': 'Friday', 'edition': 2, 'open': '9 AM', 'close': '4 PM'}]`,
        },
      }
    ),
    makeMmLesson(
      'genai-mm-12-timetable-project',
      12,
      'Project — Ask a timetable by voice',
      'Lab 12 · Voice Timetable Project',
      'Combine voice transcript + OCR table lookup into a cited cell response, test missing/ambiguous inputs, and evaluate each stage separately.',
      {
        sectionLabel: 'Multimodal AI Labs',
        difficulty: 'Advanced',
        readTime: '4 min read',
        definition:
          'A multimodal pipeline combines results from different input types. This project uses a spoken question to select a value from a visual timetable and returns a source-backed sentence.',
        leadParagraphs: [
          'The voice contributes Friday and close. The extracted notice contributes Friday, 9 AM, 4 PM. The lookup selects the CLOSE column. The output should be “The library closes at 4 PM on Friday.” The citation should point to page 1, Friday, CLOSE.',
        ],
        widget: 'timetable-voice-demo',
        richBlocks: [
          { type: 'h2', text: 'Make a wrong answer visible', id: 'mm12-errors' },
          {
            type: 'p',
            text: 'Try “When does the library close on Sunday?” No such row exists. Returning Saturday’s value would be a guess. A question containing two days or both actions also needs clarification. The lab intentionally supports only the small timetable vocabulary. It does not interpret general conversation or negation.',
          },
          {
            type: 'p',
            text: 'Keep the reading, speech and lookup checks separate. A correct lookup using a reference transcript does not establish speech recognition accuracy. The five examples cover answer selection. The recorded audio provides one end-to-end example.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'mm12-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — What would you change for photos of real timetables?',
            blocks: [
              {
                type: 'p',
                text: 'Check blur and rotation, keep row coordinates, verify uncertain digits, handle holidays and multiple editions, and evaluate on unseen photos and speakers. Return a clarification request when the day or source is ambiguous.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Run the full path below. Change Friday to Monday, then try a day that is missing. Inspect the cited column before enabling speech.',
          },
        ],
        code: {
          filename: 'mm12_voice_timetable.py',
          label: 'Lab 12 · Full Pipeline',
          snippet: `def answer(question):
    words = set(re.findall("[a-z]+",question.lower()))
    days = words & set("monday tuesday wednesday thursday friday saturday sunday".split())
    actions = words & {"open","close"}
    if len(days)!=1 or len(actions)!=1:
        return "Please specify one day and one action.",None
    day = next(iter(days)).title()
    action = next(iter(actions))
    matches = retrieve(day)
    if len(matches)!=1:
        return "No unique current rule.",None
    row = matches[0]
    text = f"The library {action}s at {row[action]} on {day}."
    cite = f"{row['source']} p{row['page']} · {day} · {action.upper()}"
    return text,cite

print("Inputs:",speech_source,source)
reply,citation = answer(transcript)
print(reply,citation)
if transcript==reference and citation and SPEAK:
    speak(reply)
cases = [("close friday","4 PM"),("open saturday","10 AM"),
         ("close monday","6 PM"),("close sunday","No unique"),
         ("open and close friday","Please specify")]
for q,expected in cases:
    obtained,cite = answer(q)
    assert expected in obtained,(q,obtained)
    print(q,"→",obtained)

# Expected Output:
# Inputs: PocketSphinx verified OCR
# The library closes at 4 PM on Friday. campus notice p1 · Friday · CLOSE
# close friday → The library closes at 4 PM on Friday.
# open saturday → The library opens at 10 AM on Saturday.
# close monday → The library closes at 6 PM on Monday.
# close sunday → No unique current rule.
# open and close friday → Please specify one day and one action.`,
        },
      }
    ),
  ],
};
