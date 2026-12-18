"""Lightweight localhost-only runner for executing course labs via uv.

Start locally (stdlib only, no extra packages required):
    uv run course_repo/runner/local_runner.py

Binds strictly to 127.0.0.1:8765. Environment variables passed from the UI
are forwarded in-memory to the subprocess only and are never written to disk.
"""

from __future__ import annotations

import json
import os
import shutil
import subprocess
import time
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
from typing import Any

HOST = "127.0.0.1"
PORT = 8765
LAB_DIR = Path(__file__).parent / ".lab_env"
ALLOWED_ORIGINS = {
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:4173",
    "http://127.0.0.1:4173",
}


def find_uv() -> str | None:
    return shutil.which("uv")


def run_cmd(args: list[str], cwd: Path, env: dict[str, str], timeout: int = 120) -> dict[str, Any]:
    start = time.monotonic()
    try:
        proc = subprocess.run(
            args,
            cwd=str(cwd),
            env=env,
            capture_output=True,
            text=True,
            timeout=timeout,
        )
        return {
            "ok": proc.returncode == 0,
            "exitCode": proc.returncode,
            "stdout": proc.stdout,
            "stderr": proc.stderr,
            "durationMs": round((time.monotonic() - start) * 1000),
        }
    except subprocess.TimeoutExpired:
        return {
            "ok": False,
            "exitCode": -1,
            "stdout": "",
            "stderr": f"Command timed out after {timeout}s.",
            "durationMs": round((time.monotonic() - start) * 1000),
        }


class LabHandler(BaseHTTPRequestHandler):
    def log_message(self, format: str, *args: Any) -> None:
        # Keep logs quiet and never print request payloads / secrets.
        pass

    def _cors_origin(self) -> str:
        origin = self.headers.get("Origin", "")
        if origin in ALLOWED_ORIGINS or origin.endswith(".vercel.app"):
            return origin
        return "http://localhost:5173"

    def _send_json(self, status: int, payload: dict[str, Any]) -> None:
        raw = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Access-Control-Allow-Origin", self._cors_origin())
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()
        self.wfile.write(raw)

    def _read_json(self) -> dict[str, Any]:
        length = int(self.headers.get("Content-Length", "0"))
        body = self.rfile.read(length) if length > 0 else b"{}"
        return json.loads(body.decode("utf-8"))

    def do_OPTIONS(self) -> None:  # noqa: N802
        self._send_json(200, {"ok": True})

    def do_GET(self) -> None:  # noqa: N802
        if self.path == "/health":
            uv_path = find_uv()
            self._send_json(
                200,
                {
                    "ok": True,
                    "uvAvailable": bool(uv_path),
                    "envReady": (LAB_DIR / ".venv").exists(),
                    "labDir": str(LAB_DIR),
                },
            )
            return
        self._send_json(404, {"ok": False, "error": "Not found"})

    def do_POST(self) -> None:  # noqa: N802
        uv_path = find_uv()
        if not uv_path:
            self._send_json(400, {"ok": False, "stderr": "uv not found on PATH. Install uv first."})
            return

        try:
            payload = self._read_json()
        except Exception:
            self._send_json(400, {"ok": False, "stderr": "Invalid JSON payload."})
            return

        if self.path == "/setup":
            packages = [p for p in payload.get("packages", []) if isinstance(p, str) and p.strip()]
            if not packages:
                self._send_json(400, {"ok": False, "stderr": "No packages provided."})
                return
            LAB_DIR.mkdir(parents=True, exist_ok=True)
            env = os.environ.copy()
            if not (LAB_DIR / "pyproject.toml").exists():
                init_res = run_cmd([uv_path, "init", "--no-readme"], LAB_DIR, env)
                if not init_res["ok"]:
                    self._send_json(500, init_res)
                    return
            add_res = run_cmd([uv_path, "add", *packages], LAB_DIR, env, timeout=180)
            self._send_json(200 if add_res["ok"] else 500, add_res)
            return

        if self.path == "/run":
            code = str(payload.get("code", ""))
            if not code.strip():
                self._send_json(400, {"ok": False, "stderr": "No code provided."})
                return
            LAB_DIR.mkdir(parents=True, exist_ok=True)
            env = os.environ.copy()
            for key, value in (payload.get("env") or {}).items():
                if isinstance(key, str) and key.strip() and isinstance(value, str) and value:
                    env[key.strip()] = value
            script_path = LAB_DIR / "run_cell.py"
            script_path.write_text(code, encoding="utf-8")
            result = run_cmd([uv_path, "run", str(script_path)], LAB_DIR, env, timeout=90)
            self._send_json(200, result)
            return

        self._send_json(404, {"ok": False, "error": "Not found"})


def main() -> None:
    server = HTTPServer((HOST, PORT), LabHandler)
    print(f"Learn AI/ML local uv runner listening on http://{HOST}:{PORT}")
    print("Press Ctrl+C to stop.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
