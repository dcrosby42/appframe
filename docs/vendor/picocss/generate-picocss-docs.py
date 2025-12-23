#!/usr/bin/env python3
import re
import shutil
import subprocess
import urllib.request
from pathlib import Path

base = "https://picocss.com/docs"
# /{pagename}

doc_groups = {
    "Getting_Started": [
        "",
        "color-schemes",
    ],
    "Content": [
        "typography",
        "link",
        "button",
        "table",
    ],
    "Layout": [
        "container",
        "landmarks-section",
        "grid",
        "overflow-auto",
    ],
    "Forms": [
        "forms",
        "forms/input",
        "forms/textarea",
        "forms/select",
        "forms/checkboxes",
        "forms/radios",
        "forms/range",
    ],
    "Components": [
        "accordion",
        "card",
        "dropdown",
        "group",
        "loading",
        "modal",
        "nav",
        "progress",
        "tooltip",
    ],
}


def fetch_html(url, dest):
    with urllib.request.urlopen(url) as response:
        dest.write_bytes(response.read())


def convert_html_to_md(html_path, md_path):
    subprocess.run(
        ["pandoc", str(html_path), "-o", str(md_path)],
        check=True,
    )


def concat_markdown(md_paths, out_path):
    print(f"Generating {out_path}")
    content = []
    for path in md_paths:
        content.append(strip_markdown(path.read_text()))
    out_path.write_text("\n\n".join(content).rstrip() + "\n")


def build_docs(output_root):
    pandoc = shutil.which("pandoc")
    if pandoc is None:
        raise SystemExit("pandoc is required but was not found in PATH.")

    output_root.mkdir(parents=True, exist_ok=True)
    for group_name, pages in doc_groups.items():
        group_dir = output_root / group_name
        group_dir.mkdir(parents=True, exist_ok=True)
        md_paths = []
        for name in pages:
            slug = (name or "index").replace("/", "_")
            url = f"{base}/{name}" if name else base
            html_path = group_dir / f"{slug}.html"
            md_path = group_dir / f"{slug}.md"
            print(f"Downloading: {url}")
            print(f"    into html: {html_path}")
            print(f"    into markdown: {md_path}")
            fetch_html(url, html_path)
            convert_html_to_md(html_path, md_path)
            md_paths.append(md_path)
        concat_markdown(md_paths, output_root / f"{group_name}.md")
        shutil.rmtree(group_dir)


def strip_markdown(text):
    lines = text.splitlines()
    output = []
    skip_section = False
    for line in lines:
        if re.match(r"^:{3,}.*$", line):
            continue
        if re.match(r"^##\s+Documentation\s*$", line):
            skip_section = True
            continue
        if skip_section and re.match(r"^#{1,2}\s+", line):
            skip_section = False
        if skip_section:
            continue
        if "data:image/svg" in line:
            continue
        output.append(line)
    return "\n".join(output)


if __name__ == "__main__":
    output_root = Path("pico-docs")
    build_docs(output_root)
