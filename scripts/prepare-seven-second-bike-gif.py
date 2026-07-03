from pathlib import Path

from PIL import Image, ImageEnhance, ImageSequence


ROOT = Path(__file__).resolve().parents[1]
SOURCE = Path("/tmp/bike-ride-tenor.gif")
OUTPUT = ROOT / "src/assets/two-people-bike-garden-7s.gif"
TARGET_W, TARGET_H = 665, 470
TARGET_DURATION_MS = 7000
FRAME_DURATION_MS = 80


def cover_resize(frame):
    frame = frame.convert("RGB")
    scale = max(TARGET_W / frame.width, TARGET_H / frame.height)
    new_size = (round(frame.width * scale), round(frame.height * scale))
    resized = frame.resize(new_size, Image.Resampling.LANCZOS)
    left = (resized.width - TARGET_W) // 2
    top = (resized.height - TARGET_H) // 2
    cropped = resized.crop((left, top, left + TARGET_W, top + TARGET_H))
    cropped = ImageEnhance.Contrast(cropped).enhance(1.06)
    cropped = ImageEnhance.Color(cropped).enhance(1.04)
    return cropped.convert("P", palette=Image.Palette.ADAPTIVE, colors=96)


def main():
    source = Image.open(SOURCE)
    frames = [cover_resize(frame) for frame in ImageSequence.Iterator(source)]
    target_frame_count = TARGET_DURATION_MS // FRAME_DURATION_MS
    looped = [frames[index % len(frames)] for index in range(target_frame_count)]
    looped[0].save(
        OUTPUT,
        save_all=True,
        append_images=looped[1:],
        duration=FRAME_DURATION_MS,
        loop=0,
        optimize=True,
        disposal=2,
    )
    print(f"Created {OUTPUT} with {len(looped)} frames at {FRAME_DURATION_MS}ms = {len(looped) * FRAME_DURATION_MS}ms")


if __name__ == "__main__":
    main()
