# 🎥 AI Video & Meeting Assistant

> **Analogy — Executive Note-Taker + Q&A Desk:**  
> Give it a YouTube link or audio/video file: it downloads and slices the audio, transcribes speech (English via local **Whisper** or Hinglish via **Sarvam**), summarizes key points, extracts action items & decisions, and indexes the transcript into **ChromaDB** so you can chat with the video.

---

## 🏗️ Architecture

```mermaid
flowchart LR
    I["YouTube URL / Audio / Video"] --> A["utils/audio_processor.py\n(yt-dlp + pydub)"]
    A --> T["core/transcriber.py\n(Whisper / Sarvam STT)"]
    T --> S["core/summarizer.py\n(Title + Map-Reduce Summary)"]
    T --> E["core/extractor.py\n(Action Items, Decisions, Questions)"]
    T --> V["core/vector_store.py\n(Chroma + HuggingFaceEmbeddings)"]
    V --> R["core/rag_engine.py\n(ChatGroq Q&A)"]
```

---

## 📂 Important Files

| File | Purpose |
| :--- | :--- |
| `app.py` | Streamlit Web UI for video/audio processing, summaries & RAG chat |
| `main.py` | Terminal CLI runner for the full video-to-RAG pipeline |
| `utils/audio_processor.py` | Downloads YouTube audio (`yt-dlp`) & chunks audio (`pydub`) |
| `core/transcriber.py` | Speech-to-text via local `openai-whisper` or Sarvam API |
| `core/summarizer.py` | Generates meeting title & summary using `ChatGroq` (`openai/gpt-oss-20b`) |
| `core/extractor.py` | Extracts action items, key decisions & open questions |
| `core/vector_store.py` | Builds/loads `Chroma` DB with `all-MiniLM-L6-v2` embeddings |
| `core/rag_engine.py` | LCEL RAG Q&A chain powered by `ChatGroq` |

---

## 🚀 How to Run

### Streamlit Web UI
```bash
source venv/bin/activate
streamlit run 06_AgenticAI/projects/03_ai_video_assistant/app.py
```

### Terminal CLI
```bash
source venv/bin/activate
python 06_AgenticAI/projects/03_ai_video_assistant/main.py
```
