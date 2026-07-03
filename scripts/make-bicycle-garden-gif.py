from math import cos, pi, sin
from pathlib import Path

from PIL import Image, ImageDraw, ImageEnhance, ImageFilter


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "src/assets/editorial-left.png"
OUTPUT = ROOT / "src/assets/bicycle-garden.gif"
WIDTH, HEIGHT = 665, 470
FRAMES = 30


def crop_motion_frame(source, frame_index):
    phase = frame_index / FRAMES
    scale = 1.045
    scaled = source.resize((round(WIDTH * scale), round(HEIGHT * scale)), Image.Resampling.BICUBIC)
    drift_x = round((sin(phase * 2 * pi) * 5) + (phase - 0.5) * 8)
    drift_y = round(cos(phase * 2 * pi) * 2)
    left = (scaled.width - WIDTH) // 2 + drift_x
    top = (scaled.height - HEIGHT) // 2 + drift_y
    return scaled.crop((left, top, left + WIDTH, top + HEIGHT)).convert("RGBA")


def draw_wheel(draw, center, radius, phase, color):
    cx, cy = center
    spin = phase * 2 * pi
    draw.ellipse((cx - radius, cy - radius, cx + radius, cy + radius), outline=color, width=2)
    for spoke in range(6):
        angle = spin + spoke * pi / 3
        draw.line(
            (cx, cy, cx + cos(angle) * radius * 0.9, cy + sin(angle) * radius * 0.9),
            fill=color,
            width=1,
        )


def make_frame(source, frame_index):
    phase = frame_index / FRAMES
    frame = crop_motion_frame(source, frame_index)
    overlay = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)

    # The wheel accents sit where the two bicycles already are in the source photo.
    wheel_color = (16, 34, 32, 106)
    draw_wheel(draw, (366, 299), 20, phase * 2.8, wheel_color)
    draw_wheel(draw, (438, 292), 18, phase * 2.8 + 0.35, wheel_color)

    # Add a soft sun sweep and grass movement so the still photo feels like a garden cinemagraph.
    glow_x = int(250 + sin(phase * 2 * pi) * 42)
    draw.ellipse((glow_x - 150, 64, glow_x + 170, 300), fill=(255, 238, 168, 18))
    for blade in range(34):
        x = 245 + blade * 8
        y = 326 + (blade % 5) * 7
        sway = sin(phase * 2 * pi + blade * 0.43) * 4
        draw.line((x, y, x + sway, y - 16), fill=(221, 219, 153, 28), width=1)

    frame = Image.alpha_composite(frame, overlay)
    frame = ImageEnhance.Contrast(frame).enhance(1.05)
    frame = ImageEnhance.Color(frame).enhance(1.04)
    frame = frame.filter(ImageFilter.UnsharpMask(radius=1.1, percent=80, threshold=4))
    return frame.convert("P", palette=Image.Palette.ADAPTIVE, colors=96)


def main():
    source = Image.open(SOURCE).convert("RGBA")
    frames = [make_frame(source, index) for index in range(FRAMES)]
    frames[0].save(
        OUTPUT,
        save_all=True,
        append_images=frames[1:],
        duration=72,
        loop=0,
        optimize=True,
        disposal=2,
    )
    print(f"Created {OUTPUT}")


if __name__ == "__main__":
    main()
