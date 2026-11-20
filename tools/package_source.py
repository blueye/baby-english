#!/usr/bin/env python3
"""
Source Package Builder
======================

Packs the current working tree (code, lesson data, images, audio, tools and docs) into a
zip that can be unpacked and run elsewhere; see docs/deployment.md. Uncommitted changes are
included. Git metadata, installed dependencies, build output and local caches are left out:
the target installs dependencies with `npm ci` and builds on its own.

Usage (from anywhere):
    python3 tools/package_source.py                 # release/baby-english-source-YYYYMMDD-HHMMSS.zip
    python3 tools/package_source.py -o /tmp/app.zip # custom output path
    python3 tools/package_source.py --dry-run       # list the files that would be packed

Every entry sits under a top-level baby-english/ folder, so unzipping never spills files
into the current directory.
"""

import argparse
import fnmatch
import os
import sys
import time
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TOP_FOLDER = "baby-english"

# Directory names skipped wherever they appear
EXCLUDED_DIRS = {
    ".git",
    "node_modules",
    "dist",
    "dist-ssr",
    "release",
    ".codebase-memory",
    ".idea",
    ".vscode",
    "__pycache__",
    ".pytest_cache",
    ".mypy_cache",
    ".cache",
}

# File name patterns skipped wherever they appear; .env files may hold local secrets
EXCLUDED_FILES = [
    "*.log",
    ".DS_Store",
    "*.local",
    "*.pyc",
    "*.sw?",
    ".env",
    ".env.*",
    "baby-english-source-*.zip",
]


def is_excluded_file(name):
    return any(fnmatch.fnmatch(name, pattern) for pattern in EXCLUDED_FILES)


def collect_files(root):
    files = []
    for current, dirs, names in os.walk(root):
        dirs[:] = sorted(d for d in dirs if d not in EXCLUDED_DIRS)
        for name in sorted(names):
            if not is_excluded_file(name):
                files.append(Path(current) / name)
    return files


def human_size(size):
    for unit in ["B", "KB", "MB", "GB"]:
        if size < 1024 or unit == "GB":
            return f"{size:.1f} {unit}" if unit != "B" else f"{size} B"
        size /= 1024


def main():
    parser = argparse.ArgumentParser(description="Pack the project source and assets into a zip.")
    parser.add_argument("-o", "--output", help="zip path (default: release/baby-english-source-<time>.zip)")
    parser.add_argument("--dry-run", action="store_true", help="list the files without writing the zip")
    args = parser.parse_args()

    files = collect_files(ROOT)
    total = sum(path.stat().st_size for path in files)

    if args.dry_run:
        for path in files:
            print(path.relative_to(ROOT).as_posix())
        print(f"\n{len(files)} files, {human_size(total)} before compression")
        return

    stamp = time.strftime("%Y%m%d-%H%M%S")
    output = Path(args.output).resolve() if args.output else ROOT / "release" / f"baby-english-source-{stamp}.zip"
    output.parent.mkdir(parents=True, exist_ok=True)
    # 输出放在项目里时不能把自己也打进去；默认的 release/ 已经排除，这里兜住 -o 指到项目里别处的情况
    files = [path for path in files if path.resolve() != output]

    with zipfile.ZipFile(output, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=6) as archive:
        for path in files:
            archive.write(path, f"{TOP_FOLDER}/{path.relative_to(ROOT).as_posix()}")

    print(f"Packed {len(files)} files ({human_size(total)}) into:")
    print(f"  {output} ({human_size(output.stat().st_size)})")


if __name__ == "__main__":
    sys.exit(main())
