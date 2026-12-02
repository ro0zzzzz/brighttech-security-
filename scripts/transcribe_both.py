import json
import os
import subprocess
from faster_whisper import WhisperModel

OUT_DIR = r"E:\antigravity\bright-tech-security\client-assets\Bright_Tech_Commercial_Production_Package\05_OUTPUTS"
os.makedirs(OUT_DIR, exist_ok=True)

MAIN_VID = r"C:\Users\kazi tech\Downloads\Ai video\IMG_0315 (1).MOV"
VOICE_REF = r"C:\Users\kazi tech\Downloads\BrightTech_Premium_Reel.mp4"

MAIN_WAV = os.path.join(OUT_DIR, "main_raw.wav")
REF_WAV = os.path.join(OUT_DIR, "voice_ref.wav")

for src, dst in [(MAIN_VID, MAIN_WAV), (VOICE_REF, REF_WAV)]:
    subprocess.run(
        ["ffmpeg", "-y", "-i", src, "-vn", "-ac", "1", "-ar", "16000", dst],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
print("WAV extraction complete.")

model = WhisperModel("small", device="cpu", compute_type="int8")

def format_srt_time(seconds: float) -> str:
    ms = int(round(seconds * 1000))
    hrs, rem = divmod(ms, 3600000)
    mins, rem = divmod(rem, 60000)
    secs, ms = divmod(rem, 1000)
    return f"{hrs:02d}:{mins:02d}:{secs:02d},{ms:03d}"

def transcribe_file(wav_path: str, prefix: str):
    segments, info = model.transcribe(
        wav_path,
        language="bn",
        word_timestamps=True,
        vad_filter=True,
    )
    seg_list = []
    srt_lines = []
    for idx, seg in enumerate(segments, start=1):
        words = [
            {"word": w.word.strip(), "start": round(w.start, 3), "end": round(w.end, 3)}
            for w in (seg.words or [])
        ]
        seg_list.append({
            "id": idx,
            "start": round(seg.start, 3),
            "end": round(seg.end, 3),
            "text": seg.text.strip(),
            "words": words,
        })
        srt_lines.append(
            f"{idx}\n{format_srt_time(seg.start)} --> {format_srt_time(seg.end)}\n{seg.text.strip()}\n"
        )
    with open(os.path.join(OUT_DIR, f"{prefix}.json"), "w", encoding="utf-8") as f:
        json.dump(seg_list, f, ensure_ascii=False, indent=2)
    with open(os.path.join(OUT_DIR, f"{prefix}.srt"), "w", encoding="utf-8") as f:
        f.write("\n".join(srt_lines))
    print(f"Transcribed {prefix}: {len(seg_list)} segments")
    for s in seg_list:
        print(f"  [{s['start']:.2f} - {s['end']:.2f}] {s['text']}")

print("\n=== VOICE REFERENCE TRANSCRIPT ===")
transcribe_file(REF_WAV, "voice_ref_transcript")

print("\n=== MAIN RAW VIDEO TRANSCRIPT ===")
transcribe_file(MAIN_VID if False else MAIN_WAV, "main_raw_transcript")
