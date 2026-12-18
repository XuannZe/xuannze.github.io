"""Crop the FleX screenshots and save them as small WebP files.

Usage: python scripts/prepare_images.py <screenshots_dir> <out_dir>
"""
import sys
from pathlib import Path

from PIL import Image

SIDEBAR = 290  # left sidebar holds the test account's username
MAX_WIDTH = 1200
LIMIT = 250 * 1024
FILES = {
    "40-trade-page.png": "flex-trade.webp",
    "103-chart-ma-ema-rsi-on.png": "flex-chart.webp",
}


def main(src_dir: Path, out_dir: Path) -> None:
    out_dir.mkdir(parents=True, exist_ok=True)
    for src_name, out_name in FILES.items():
        img = Image.open(src_dir / src_name).convert("RGB")
        img = img.crop((SIDEBAR, 0, img.width, img.height))
        if img.width > MAX_WIDTH:
            img = img.resize((MAX_WIDTH, round(img.height * MAX_WIDTH / img.width)), Image.LANCZOS)
        out = out_dir / out_name
        img.save(out, "WEBP", quality=80)
        size = out.stat().st_size
        assert size < LIMIT, f"{out_name} is {size} bytes, over {LIMIT}"
        print(f"{out_name} {img.width}x{img.height} {size // 1024} KB")


if __name__ == "__main__":
    main(Path(sys.argv[1]), Path(sys.argv[2]))
