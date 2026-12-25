"""Generate LoopC brand assets for site/ and erp/ from brand/loopc-logo-source.png.

Run from the repo root:  python brand/generate_brand_assets.py
Requires Pillow. The source logo is never modified; only derived files are written.
"""

from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "brand" / "loopc-logo-source.png"

NAVY = (8, 13, 24)  # #080D18
SATURATION_THRESHOLD = 60  # separates the blue "C" from the neutral "Loop" letters


def is_brand_blue(r: int, g: int, b: int) -> bool:
    return max(r, g, b) - min(r, g, b) > SATURATION_THRESHOLD


def trim(img: Image.Image, pad: int) -> Image.Image:
    box = img.getchannel("A").point(lambda a: 255 if a > 8 else 0).getbbox()
    cropped = img.crop(box)
    out = Image.new("RGBA", (cropped.width + pad * 2, cropped.height + pad * 2), (0, 0, 0, 0))
    out.paste(cropped, (pad, pad))
    return out


def light_background_version(img: Image.Image) -> Image.Image:
    """Recolor the white "Loop" letters to navy; keep the blue "C" untouched."""
    out = img.copy()
    px = out.load()
    for y in range(out.height):
        for x in range(out.width):
            r, g, b, a = px[x, y]
            if a and not is_brand_blue(r, g, b):
                px[x, y] = (*NAVY, a)
    return out


def symbol(img: Image.Image) -> Image.Image:
    """Crop the blue "C" mark into a transparent square."""
    px = img.load()
    xs, ys = [], []
    for y in range(img.height):
        for x in range(img.width):
            r, g, b, a = px[x, y]
            if a > 16 and is_brand_blue(r, g, b):
                xs.append(x)
                ys.append(y)
    c = img.crop((min(xs), min(ys), max(xs) + 1, max(ys) + 1))
    cpx = c.load()
    for y in range(c.height):
        for x in range(c.width):
            r, g, b, a = cpx[x, y]
            if a and not is_brand_blue(r, g, b):
                cpx[x, y] = (0, 0, 0, 0)
    side = max(c.size)
    square = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    square.paste(c, ((side - c.width) // 2, (side - c.height) // 2))
    return square


def on_tile(mark: Image.Image, size: int, background: tuple[int, int, int], inset: float) -> Image.Image:
    tile = Image.new("RGBA", (size, size), (*background, 255))
    inner = round(size * (1 - inset * 2))
    m = mark.resize((inner, inner), Image.LANCZOS)
    tile.alpha_composite(m, ((size - inner) // 2, (size - inner) // 2))
    return tile


def resize_width(img: Image.Image, width: int) -> Image.Image:
    return img.resize((width, round(img.height * width / img.width)), Image.LANCZOS)


def main() -> None:
    source = Image.open(SOURCE).convert("RGBA")
    dark = trim(source, pad=8)
    light = light_background_version(dark)
    mark = symbol(source)
    mark_padded = Image.new("RGBA", (round(mark.width * 1.12),) * 2, (0, 0, 0, 0))
    mark_padded.paste(mark, ((mark_padded.width - mark.width) // 2,) * 2)

    for app in ("site", "erp"):
        public = ROOT / app / "public" / "brand"
        public.mkdir(parents=True, exist_ok=True)
        resize_width(dark, 960).save(public / "loopc-logo-dark-bg.png", optimize=True)
        resize_width(light, 960).save(public / "loopc-logo-light-bg.png", optimize=True)
        mark_padded.resize((512, 512), Image.LANCZOS).save(public / "loopc-symbol.png", optimize=True)
        on_tile(mark, 1024, NAVY, 0.18).convert("RGB").save(public / "loopc-app-icon-1024.png", optimize=True)
        on_tile(mark, 192, NAVY, 0.18).convert("RGB").save(public / "icon-192.png", optimize=True)
        on_tile(mark, 512, NAVY, 0.18).convert("RGB").save(public / "icon-512.png", optimize=True)

        app_dir = ROOT / app / ("app" if app == "site" else "src/app")
        mark_padded.resize((256, 256), Image.LANCZOS).save(
            app_dir / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48), (64, 64)]
        )
        mark_padded.resize((512, 512), Image.LANCZOS).save(app_dir / "icon.png", optimize=True)
        on_tile(mark, 180, NAVY, 0.16).convert("RGB").save(app_dir / "apple-icon.png", optimize=True)

    brand = ROOT / "brand"
    dark.save(brand / "loopc-logo-dark-bg-full.png", optimize=True)
    light.save(brand / "loopc-logo-light-bg-full.png", optimize=True)
    mark_padded.resize((1024, 1024), Image.LANCZOS).save(brand / "loopc-symbol-1024.png", optimize=True)
    print("Brand assets generated.")


if __name__ == "__main__":
    main()
