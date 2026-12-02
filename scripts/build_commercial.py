import json
import os
import subprocess
from PIL import Image, ImageDraw, ImageFont

MAIN_VID = r"C:\Users\kazi tech\Downloads\Ai video\IMG_0315 (1).MOV"
ASSETS_DIR = r"E:\antigravity\bright-tech-security\public\images"
OUT_DIR = r"E:\antigravity\bright-tech-security\client-assets\Bright_Tech_Commercial_Production_Package\05_OUTPUTS"
TMP_DIR = os.path.join(OUT_DIR, "_tmp_commercial")
os.makedirs(TMP_DIR, exist_ok=True)

# 15 verified clean takes from IMG_0315 (1).MOV matching BrightTech_Premium_Reel.mp4 voice/transcript
SEGMENTS = [
    (14.15, 19.45, False, "আপনার বাসা, অফিস কিংবা ব্যবসা প্রতিষ্ঠানের নিরাপত্তায় সিসিটিভি ক্যামেরা লাগাতে চাচ্ছেন?"),
    (20.30, 28.50, True,  "তাও আবার বাজেটের মধ্যে? তাহলে ব্রাইট টেক অ্যান্ড সিকিউরিটি নিয়ে আসলো ধামাকা অফার! আসসালামু আলাইকুম, আমি মোঃ সাব্বির হোসেন।"),
    (29.30, 31.05, False, "আমাদের এই প্যাকেজে থাকছে—"),
    (31.45, 36.15, False, "৪টি ক্যামেরা: ৩টি WizColor ক্যামেরা এবং ১টি Two-Way Talk ক্যামেরা।"),
    (46.55, 55.20, True,  "WizColor ক্যামেরায় রাতের অল্প আলোতেও দিনের মতো রঙিন দেখবেন, আর Two-Way Talk-এ কথা বলতে ও শুনতে পারবেন।"),
    (60.75, 67.00, False, "সাথে থাকছে ৪-চ্যানেল Two-Way Talk DVR, ৪টি বক্স অ্যাডাপ্টার ও ৪ জোড়া ভিডিও বালুন,"),
    (67.50, 70.85, False, "৫০০ GB হার্ডডিস্ক এবং ৩০ মিটার CAT6 ক্যাবল।"),
    (77.85, 80.25, False, "বাজেট কম হলেও চিন্তার কিছু নেই,"),
    (81.30, 83.55, True,  "রয়েছে সাশ্রয়ী মূল্যের এই প্যাকেজটি।"),
    (103.20, 106.80, False, "আর উন্নত প্রযুক্তির ক্যামেরা প্রয়োজন হলে রয়েছে IP ক্যামেরা।"),
    (109.85, 115.40, False, "আমাদের দক্ষ টিম আপনার বাসা, অফিস কিংবা ব্যবসা প্রতিষ্ঠানে যেয়ে"),
    (118.80, 121.00, True,  "সম্পূর্ণ সেটআপ করে দিয়ে আসবে।"),
    (136.70, 141.70, True,  "তাহলে আর দেরি কেন? যোগাযোগ করুন আমাদের ফেসবুক পেজ বা স্ক্রিনের নাম্বারে।"),
    (142.75, 144.30, False, "ঠিকানা: চাঁদপুর জেলা, ফরিদগঞ্জ থানা,"),
    (144.70, 147.00, True,  "গৃদকালিন্দিয়া বাজার, আব্দুর রশিদ সুপার মার্কেট। ব্রাইট টেক অ্যান্ড সিকিউরিটি।"),
]

# 1. Cut each segment from 4K horizontal -> 1080x1920 vertical (preserving presenter & product stack)
clip_paths = []
timeline = []
cur_t = 0.0

for i, (s, e, punch, caption) in enumerate(SEGMENTS):
    dur = round(e - s, 3)
    out_clip = os.path.join(TMP_DIR, f"seg_{i:02d}.mp4")
    if punch:
        crop_filter = "crop=1080:1920:1405:90"
    else:
        crop_filter = "crop=1215:2160:1340:0,scale=1080:1920:flags=lanczos"

    cmd = [
        "ffmpeg", "-y",
        "-ss", f"{s:.3f}",
        "-t", f"{dur:.3f}",
        "-i", MAIN_VID,
        "-vf", f"{crop_filter},fps=30,format=nv12",
        "-af", f"highpass=f=85,afftdn=nf=-22,afade=t=in:st=0:d=0.03,afade=t=out:st={max(0, dur-0.03):.3f}:d=0.03",
        "-c:v", "h264_mf", "-b:v", "8M",
        "-c:a", "aac", "-ar", "48000", "-ac", "2", "-b:a", "192k",
        out_clip,
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

    probe = subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", out_clip],
        text=True,
    ).strip()
    actual_dur = float(probe)
    timeline.append({
        "index": i,
        "start": round(cur_t, 3),
        "end": round(cur_t + actual_dur, 3),
        "caption": caption,
    })
    cur_t += actual_dur
    clip_paths.append(out_clip)

print(f"Cut {len(clip_paths)} segments. Total edit duration: {cur_t:.2f}s")

# 2. Concatenate segments
concat_list = os.path.join(TMP_DIR, "concat.txt")
with open(concat_list, "w", encoding="utf-8") as f:
    for p in clip_paths:
        f.write(f"file '{p}'\n")

base_edit = os.path.join(TMP_DIR, "base_edit.mp4")
subprocess.run(
    ["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", concat_list, "-c", "copy", base_edit],
    check=True,
    stdout=subprocess.DEVNULL,
    stderr=subprocess.DEVNULL,
)

# 3. Write SRT + timeline.json and render crisp Bengali caption PNGs via Chromium
def fmt_srt(sec: float) -> str:
    ms = int(round(sec * 1000))
    h, r = divmod(ms, 3600000)
    m, r = divmod(r, 60000)
    s, ms = divmod(r, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"

srt_path = os.path.join(OUT_DIR, "Bright_Tech_Commercial.srt")
with open(srt_path, "w", encoding="utf-8") as fsrt:
    for item in timeline:
        fsrt.write(f"{item['index']+1}\n{fmt_srt(item['start'])} --> {fmt_srt(item['end'])}\n{item['caption']}\n\n")

with open(os.path.join(TMP_DIR, "timeline.json"), "w", encoding="utf-8") as fjson:
    json.dump(timeline, fjson, ensure_ascii=False, indent=2)

subprocess.run(
    ["node", r"E:\antigravity\bright-tech-security\scripts\render_bangla_captions.mjs"],
    check=True,
)

# 4. Generate Branded Graphic Overlays (1080x1920 transparent PNGs)
font_bold = ImageFont.truetype(r"C:\Windows\Fonts\segoeuib.ttf", 27)
font_sub = ImageFont.truetype(r"C:\Windows\Fonts\segoeui.ttf", 22)
font_big = ImageFont.truetype(r"C:\Windows\Fonts\segoeuib.ttf", 34)

# Overlay A: Top Brand Header
ov_header = Image.new("RGBA", (1080, 1920), (0, 0, 0, 0))
d = ImageDraw.Draw(ov_header)
d.rounded_rectangle([(48, 54), (1032, 166)], radius=20, fill=(6, 10, 19, 215), outline=(14, 165, 233, 150), width=2)
logo = Image.open(os.path.join(ASSETS_DIR, "brand", "bright-tech-security-logo.png")).convert("RGBA")
bbox = logo.convert("L").point(lambda p: 255 if p < 245 else 0).getbbox()
if bbox:
    logo = logo.crop(bbox)
logo.thumbnail((130, 74), Image.Resampling.LANCZOS)
badge = Image.new("RGBA", (logo.width + 18, logo.height + 12), (255, 255, 255, 255))
badge.paste(logo, (9, 6), logo)
ov_header.paste(badge, (70, 110 - badge.height // 2))
d.text((70 + badge.width + 20, 74), "Bright Tech & Security", font=font_big, fill=(248, 250, 252, 255))
d.text((70 + badge.width + 20, 118), "Faridganj, Chandpur  |  +880 1620-451073", font=font_sub, fill=(56, 189, 248, 255))
ov_header_path = os.path.join(TMP_DIR, "ov_header.png")
ov_header.save(ov_header_path)

# Overlay B: Camera Package Card (placed cleanly above captions)
ov_cams = Image.new("RGBA", (1080, 1920), (0, 0, 0, 0))
dc = ImageDraw.Draw(ov_cams)
dc.rounded_rectangle([(56, 1210), (1024, 1455)], radius=22, fill=(11, 18, 33, 235), outline=(14, 165, 233, 185), width=2)
cam1 = Image.open(os.path.join(ASSETS_DIR, "products", "wiz-color-audio-camera.png")).convert("RGBA")
cam1.thumbnail((185, 155), Image.Resampling.LANCZOS)
cam2 = Image.open(os.path.join(ASSETS_DIR, "products", "two-way-talk-camera.png")).convert("RGBA")
cam2.thumbnail((185, 155), Image.Resampling.LANCZOS)
ov_cams.paste(cam1, (82, 1255), cam1)
ov_cams.paste(cam2, (282, 1255), cam2)
dc.text((495, 1245), "4-CAMERA PACKAGE", font=font_big, fill=(56, 189, 248, 255))
dc.text((495, 1296), "• 3x WizColor Audio Cameras", font=font_bold, fill=(248, 250, 252, 255))
dc.text((495, 1336), "• 1x Two-Way Talk Camera", font=font_bold, fill=(16, 185, 129, 255))
dc.text((495, 1380), "Color Night Vision + 2-Way Audio", font=font_sub, fill=(148, 163, 184, 255))
ov_cams_path = os.path.join(TMP_DIR, "ov_cams.png")
ov_cams.save(ov_cams_path)

# Overlay C: DVR & Accessories Card
ov_dvr = Image.new("RGBA", (1080, 1920), (0, 0, 0, 0))
dd = ImageDraw.Draw(ov_dvr)
dd.rounded_rectangle([(56, 1210), (1024, 1455)], radius=22, fill=(11, 18, 33, 235), outline=(16, 185, 129, 185), width=2)
dvr = Image.open(os.path.join(ASSETS_DIR, "products", "two-way-talk-4-channel-dvr.webp")).convert("RGBA")
dvr.thumbnail((275, 170), Image.Resampling.LANCZOS)
ov_dvr.paste(dvr, (82, 1255), dvr)
dd.text((385, 1245), "4-CH TWO-WAY TALK DVR", font=font_big, fill=(16, 185, 129, 255))
dd.text((385, 1296), "• 4x Box Adapters & 4x Video Baluns", font=font_bold, fill=(248, 250, 252, 255))
dd.text((385, 1336), "• 500GB Hard Disk + 30m CAT6 Cable", font=font_bold, fill=(248, 250, 252, 255))
dd.text((385, 1380), "Complete Setup & Installation Included", font=font_sub, fill=(148, 163, 184, 255))
ov_dvr_path = os.path.join(TMP_DIR, "ov_dvr.png")
ov_dvr.save(ov_dvr_path)

# Overlay D: Final Contact CTA Card
ov_cta = Image.new("RGBA", (1080, 1920), (0, 0, 0, 0))
da = ImageDraw.Draw(ov_cta)
da.rounded_rectangle([(56, 1210), (1024, 1455)], radius=22, fill=(6, 10, 19, 240), outline=(14, 165, 233, 220), width=3)
da.text((92, 1240), "ORDER NOW — BRIGHT TECH & SECURITY", font=font_big, fill=(56, 189, 248, 255))
da.rounded_rectangle([(92, 1292), (615, 1352)], radius=12, fill=(16, 185, 129, 255))
da.text((112, 1304), "Call / WhatsApp: +880 1620-451073", font=font_bold, fill=(2, 6, 23, 255))
da.text((92, 1372), "fb.com/brighttechandsecurity", font=font_sub, fill=(248, 250, 252, 255))
da.text((92, 1404), "Gridkalindia Bazar, Abdur Rashid Super Market, Faridganj", font=font_sub, fill=(148, 163, 184, 255))
ov_cta_path = os.path.join(TMP_DIR, "ov_cta.png")
ov_cta.save(ov_cta_path)

# 5. Composite base_edit + branded overlays + 15 timed Bangla caption PNGs + loudnorm
cam_start, cam_end = timeline[2]["start"], timeline[4]["end"]
dvr_start, dvr_end = timeline[5]["start"], timeline[6]["end"]
cta_start, cta_end = timeline[12]["start"], timeline[14]["end"]

inputs = [
    "-i", base_edit,
    "-i", ov_header_path,
    "-i", ov_cams_path,
    "-i", ov_dvr_path,
    "-i", ov_cta_path,
]
filters = [
    "[0:v][1:v]overlay=0:0[v1]",
    f"[v1][2:v]overlay=0:0:enable='between(t,{cam_start:.2f},{cam_end:.2f})'[v2]",
    f"[v2][3:v]overlay=0:0:enable='between(t,{dvr_start:.2f},{dvr_end:.2f})'[v3]",
    f"[v3][4:v]overlay=0:0:enable='between(t,{cta_start:.2f},{cta_end:.2f})'[v4]",
]

prev = "v4"
for idx, item in enumerate(timeline):
    sub_png = os.path.join(TMP_DIR, f"sub_{item['index']:02d}.png")
    inputs.extend(["-i", sub_png])
    in_idx = 5 + idx
    nxt = f"vs{idx}" if idx < len(timeline) - 1 else "vout"
    filters.append(f"[{prev}][{in_idx}:v]overlay=0:0:enable='between(t,{item['start']:.2f},{item['end']:.2f})'[{nxt}]")
    prev = nxt

filters.append("[0:a]loudnorm=I=-14:TP=-1.5:LRA=7[aout]")
filter_complex = ";".join(filters)

final_mp4 = os.path.join(OUT_DIR, "Bright_Tech_Commercial_Final.mp4")
subprocess.run(
    [
        "ffmpeg", "-y",
        *inputs,
        "-filter_complex", filter_complex,
        "-map", "[vout]",
        "-map", "[aout]",
        "-c:v", "h264_mf", "-b:v", "8M",
        "-c:a", "aac", "-b:a", "192k",
        "-movflags", "+faststart",
        final_mp4,
    ],
    check=True,
)
print("FINAL COMMERCIAL RENDERED:", final_mp4)
