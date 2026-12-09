#!/usr/bin/env python3
"""Generate a résumé PDF from Markdown. The default is the full portfolio.

Pipeline: Markdown  ->  styled HTML  ->  PDF (via headless Google Chrome).

Usage:
    python3 resume/generate_resume.py
    python3 resume/generate_resume.py --keep-html        # also keep the intermediate HTML
    python3 resume/generate_resume.py --input resume/vivek_resume.md --output resume/vivek_resume.pdf
    CHROME_BIN="/path/to/chrome" python3 resume/generate_resume.py

Requirements:
    pip install markdown
    A Chromium-based browser (Google Chrome / Chromium / Brave / Edge).
"""

from __future__ import annotations

import argparse
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

try:
    import markdown
except ImportError:
    sys.exit("Missing dependency. Install it with:  pip install markdown")

# Paths are resolved relative to the repo root (parent of this script's folder).
SCRIPT_DIR = Path(__file__).resolve().parent
REPO_ROOT = SCRIPT_DIR.parent
DEFAULT_INPUT = REPO_ROOT / "Vivek Sharma - Portfolio.md"
DEFAULT_OUTPUT = SCRIPT_DIR / "vivek_resume_full.pdf"

# Candidate locations for a Chromium-based browser (macOS first, then Linux).
CHROME_CANDIDATES = [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "google-chrome",
    "google-chrome-stable",
    "chromium",
    "chromium-browser",
    "brave-browser",
    "microsoft-edge",
]

CSS = """
@page {
  size: A4;
  margin: 15mm 15mm 15mm;

  @bottom-right {
    content: counter(page) " / " counter(pages);
    color: #52616b;
    font: 8.5pt Helvetica, Arial, sans-serif;
  }
}

body {
  font: 9.6pt/1.36 Helvetica, Arial, sans-serif;
  color: #1f252b;
  margin: 0;
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}

h1, h2, h3, h4 { color: #243c4d; break-after: avoid; }

h1 {
  font: 700 28pt/1.1 Georgia, "Times New Roman", serif;
  margin: 0 0 0.28rem;
}

h1 + p { margin-bottom: 0.25rem; }
h1 + p + p { color: #52616b; margin-bottom: 1.35rem; }

h2 {
  border-bottom: 0.75pt solid #a9b5bd;
  font-size: 13pt;
  margin: 1.05rem 0 0.42rem;
  padding-bottom: 0.16rem;
}

h3 {
  font-size: 11pt;
  margin: 0.86rem 0 0.25rem;
}

h3 + p:has(> strong:first-child) { break-after: avoid; }

h4 {
  color: #435664;
  font-size: 10pt;
  margin: 0.66rem 0 0.2rem;
}

p { margin: 0 0 0.48rem; orphans: 2; widows: 2; }
a { color: #244b66; text-underline-offset: 2px; }

ul { margin: 0.16rem 0 0.55rem; padding-left: 1.05rem; }
li { margin: 0 0 0.18rem; break-inside: avoid; }

table {
  border-collapse: collapse;
  width: 100%;
  margin: 0.25rem 0 0.7rem;
  font-size: 9.5pt;
  line-height: 1.37;
}

thead { display: table-header-group; }

th, td {
  border-bottom: 0.5pt solid #d6dde1;
  padding: 0.34rem 0.48rem;
  text-align: left;
  vertical-align: top;
  overflow-wrap: anywhere;
}

th {
  background: #f0f3f5;
  color: #243c4d;
}

tr { break-inside: avoid; }
table:has(th:nth-child(2):last-child) th:first-child { width: 26%; }
table:has(th:nth-child(3):last-child) th:first-child { width: 24%; }
table:has(th:nth-child(3):last-child) th:nth-child(2) { width: 19%; }

hr { border: 0; border-top: 0.5pt solid #d6dde1; }
"""

HTML_TEMPLATE = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Vivek Sharma — Resume</title>
<style>{css}</style>
</head>
<body>
{body}
</body>
</html>
"""


def find_chrome(explicit: str | None) -> str:
    """Return a usable Chrome/Chromium executable path or exit with guidance."""
    candidates = []
    if explicit:
        candidates.append(explicit)
    if os.environ.get("CHROME_BIN"):
        candidates.append(os.environ["CHROME_BIN"])
    candidates.extend(CHROME_CANDIDATES)

    for cand in candidates:
        if os.path.sep in cand:
            if Path(cand).exists():
                return cand
        else:
            found = shutil.which(cand)
            if found:
                return found

    sys.exit(
        "Could not find a Chromium-based browser.\n"
        "Install Google Chrome, or point the script at one:\n"
        '    CHROME_BIN="/path/to/chrome" python3 resume/generate_resume.py'
    )


def render_html(md_path: Path) -> str:
    text = md_path.read_text(encoding="utf-8")
    body = markdown.markdown(
        text,
        extensions=["tables", "sane_lists", "smarty"],
    )
    return HTML_TEMPLATE.format(css=CSS, body=body)


def html_to_pdf(chrome: str, html_path: Path, pdf_path: Path) -> None:
    cmd = [
        chrome,
        "--headless",
        "--disable-gpu",
        "--no-pdf-header-footer",
        "--no-sandbox",
        f"--print-to-pdf={pdf_path}",
        html_path.as_uri(),
    ]
    result = subprocess.run(cmd, capture_output=True, text=True)
    if result.returncode != 0 or not pdf_path.exists():
        sys.exit(
            "Chrome failed to render the PDF.\n"
            f"Command: {' '.join(cmd)}\n"
            f"stderr:\n{result.stderr}"
        )


def main() -> None:
    parser = argparse.ArgumentParser(description="Convert the portfolio Markdown to a PDF resume.")
    parser.add_argument("--input", type=Path, default=DEFAULT_INPUT, help="Source Markdown file.")
    parser.add_argument("--output", type=Path, default=DEFAULT_OUTPUT, help="Destination PDF file.")
    parser.add_argument("--chrome", default=None, help="Path to a Chrome/Chromium executable.")
    parser.add_argument("--keep-html", action="store_true", help="Keep the intermediate HTML file.")
    args = parser.parse_args()

    if not args.input.exists():
        sys.exit(f"Input Markdown not found: {args.input}")

    args.output = args.output.resolve()
    args.output.parent.mkdir(parents=True, exist_ok=True)
    chrome = find_chrome(args.chrome)
    html = render_html(args.input)

    if args.keep_html:
        html_path = args.output.with_suffix(".html")
        html_path.write_text(html, encoding="utf-8")
        cleanup = False
    else:
        tmp = tempfile.NamedTemporaryFile(
            mode="w", suffix=".html", delete=False, encoding="utf-8", dir=str(args.output.parent)
        )
        tmp.write(html)
        tmp.close()
        html_path = Path(tmp.name)
        cleanup = True

    try:
        html_to_pdf(chrome, html_path, args.output)
        print(f"Generated {args.output}")
        if args.keep_html:
            print(f"Kept intermediate HTML at {html_path}")
    finally:
        if cleanup and html_path.exists():
            html_path.unlink()


if __name__ == "__main__":
    main()
