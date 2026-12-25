#!/usr/bin/env python3
"""
Resize and compress website photos, then build gallery thumbnails.

Run from the project root:
    python3 scripts/optimize-images.py

Full photos stay in their current folders so existing HTML and data.js
paths keep working. Gallery grid thumbnails are written to
images/thumbs/gallery/, using the same folder and file names.
"""

from __future__ import annotations

import os
import stat
import sys
from PIL import Image, ImageOps

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
IMAGES = os.path.join(ROOT, "images")
THUMBS = os.path.join(IMAGES, "thumbs", "gallery")

# Longest side, in pixels. The browser shrinks photos to fit the layout,
# so files larger than this waste download time.
MAX_SIDE = {
    "webpages": 1600,
    "events": 1600,
    "gallery": 1920,
}
THUMB_SIDE = 800
JPEG_QUALITY = 80
THUMB_QUALITY = 72
LOGO_MAX_SIDE = 192


def is_image(name: str) -> bool:
    lower = name.lower()
    return lower.endswith((".jpg", ".jpeg", ".png", ".webp"))


def open_image(path: str) -> Image.Image:
    image = Image.open(path)
    image = ImageOps.exif_transpose(image)
    return image


def fit_inside(image: Image.Image, max_side: int) -> Image.Image:
    width, height = image.size
    longest = max(width, height)
    if longest <= max_side:
        return image
    scale = max_side / float(longest)
    new_size = (max(1, int(width * scale)), max(1, int(height * scale)))
    return image.resize(new_size, Image.Resampling.LANCZOS)


def clear_immutable(path: str) -> None:
    """macOS can mark downloaded photos as immutable (uchg). Clear that first."""
    if not os.path.exists(path):
        return
    try:
        flags = os.stat(path).st_flags
    except AttributeError:
        return
    immutable = getattr(stat, "UF_IMMUTABLE", 0)
    if immutable and flags & immutable:
        os.chflags(path, flags & ~immutable)


def save_jpeg(image: Image.Image, path: str, quality: int) -> None:
    rgb = image.convert("RGB")
    folder = os.path.dirname(path)
    os.makedirs(folder, exist_ok=True)
    temp_path = path + ".tmp.jpg"
    rgb.save(
        temp_path,
        "JPEG",
        quality=quality,
        optimize=True,
        progressive=True,
    )
    clear_immutable(path)
    os.replace(temp_path, path)


def save_png(image: Image.Image, path: str) -> None:
    temp_path = path + ".tmp.png"
    image.save(temp_path, "PNG", optimize=True)
    clear_immutable(path)
    os.replace(temp_path, path)


def folder_kind(path: str) -> str:
    relative = os.path.relpath(path, IMAGES)
    top = relative.split(os.sep)[0]
    return top


def optimize_logo(path: str) -> None:
    image = open_image(path)
    image = fit_inside(image, LOGO_MAX_SIDE)
    save_png(image, path)


def optimize_photo(path: str) -> None:
    kind = folder_kind(path)
    max_side = MAX_SIDE.get(kind, 1600)
    image = open_image(path)
    image = fit_inside(image, max_side)
    save_jpeg(image, path, JPEG_QUALITY)


def write_gallery_thumb(source_path: str) -> None:
    relative = os.path.relpath(source_path, os.path.join(IMAGES, "gallery"))
    thumb_path = os.path.join(THUMBS, relative)
    image = open_image(source_path)
    image = fit_inside(image, THUMB_SIDE)
    save_jpeg(image, thumb_path, THUMB_QUALITY)


def iter_source_images():
    for dirpath, dirnames, filenames in os.walk(IMAGES):
        # Thumbnails are outputs, not sources.
        dirnames[:] = [name for name in dirnames if name != "thumbs"]
        for name in filenames:
            if name.startswith("."):
                continue
            if name.endswith(".tmp.jpg") or name.endswith(".tmp.png"):
                continue
            if is_image(name):
                yield os.path.join(dirpath, name)


def main() -> int:
    sources = list(iter_source_images())
    if not sources:
        print("No images found in", IMAGES)
        return 1

    before = sum(os.path.getsize(path) for path in sources)
    failed = []

    for index, path in enumerate(sources, start=1):
        relative = os.path.relpath(path, ROOT)
        try:
            if os.path.basename(path) == "talem-logo-white.png":
                optimize_logo(path)
            else:
                optimize_photo(path)
                if folder_kind(path) == "gallery":
                    write_gallery_thumb(path)
        except Exception as error:  # noqa: BLE001 - report and keep going
            failed.append((relative, str(error)))
            print("FAILED", relative, error)
            continue

        if index % 25 == 0 or index == len(sources):
            print("Processed %d / %d" % (index, len(sources)))

    after_sources = [
        path for path in sources if os.path.exists(path)
    ]
    after = sum(os.path.getsize(path) for path in after_sources)
    thumb_bytes = 0
    thumb_count = 0
    if os.path.isdir(THUMBS):
        for dirpath, _, filenames in os.walk(THUMBS):
            for name in filenames:
                if is_image(name):
                    thumb_count += 1
                    thumb_bytes += os.path.getsize(os.path.join(dirpath, name))

    print(
        "Original photos: %.1f MB -> %.1f MB"
        % (before / 1024 / 1024, after / 1024 / 1024)
    )
    print("Gallery thumbnails: %d files, %.1f MB" % (thumb_count, thumb_bytes / 1024 / 1024))
    if failed:
        print("Failed files:", len(failed))
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
