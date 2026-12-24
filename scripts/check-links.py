#!/usr/bin/env python3
"""Static checks for the PAK-MESH repo (stdlib only).

  python3 scripts/check-links.py              # JSON validity, internal links, secret patterns
  python3 scripts/check-links.py --external   # additionally probe every external link (report-only unless --strict)

Exit code 1 if any blocking check fails.
"""
import argparse
import json
import pathlib
import re
import sys
import urllib.error
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
SKIP_DIRS = {".git", "node_modules", "__pycache__"}
UA = "PAK-MESH-link-check (+https://matx104.github.io/PAK-MESH/)"
SECRET_PATTERNS = [
    r"ghp_[A-Za-z0-9]{30,}", r"gho_[A-Za-z0-9]{30,}", r"github_pat_[A-Za-z0-9_]{30,}",
    r"AKIA[0-9A-Z]{16}", r"sk-[A-Za-z0-9]{32,}", r"xox[bp]-[A-Za-z0-9-]{10,}",
    r"-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----",
]

failures = []
warnings = []


def fail(msg):
    failures.append(msg)


def repo_files(exts=None):
    for p in ROOT.rglob("*"):
        if not p.is_file() or any(part in SKIP_DIRS for part in p.parts):
            continue
        if exts and p.suffix not in exts:
            continue
        yield p


def check_json():
    files = list((ROOT / "data").glob("*.json")) + [ROOT / "manifest.webmanifest"]
    for f in files:
        try:
            json.loads(f.read_text(encoding="utf-8"))
        except Exception as e:  # noqa: BLE001
            fail(f"invalid JSON: {f.relative_to(ROOT)}: {e}")
    print(f"json: {len(files)} files checked")


def check_secrets():
    hits = 0
    for p in repo_files({".md", ".json", ".js", ".yml", ".yaml", ".html", ".css", ".webmanifest", ".txt"}):
        text = p.read_text(encoding="utf-8", errors="ignore")
        for pat in SECRET_PATTERNS:
            for m in re.finditer(pat, text):
                hits += 1
                fail(f"possible secret in {p.relative_to(ROOT)}: {m.group(0)[:12]}…")
    print(f"secrets: {hits} hits")


def check_internal():
    # Markdown relative links
    md_count = 0
    for p in list(ROOT.glob("*.md")) + list((ROOT / "docs").rglob("*.md")) + list((ROOT / ".github").rglob("*.md")):
        text = p.read_text(encoding="utf-8")
        for m in re.finditer(r"\]\(([^)\s]+)\)", text):
            href = m.group(1)
            if re.match(r"^(https?:|mailto:|#)", href):
                continue
            md_count += 1
            target = (p.parent / href.split("#")[0]).resolve()
            if not target.exists():
                fail(f"broken relative link in {p.relative_to(ROOT)}: {href}")
    print(f"markdown links: {md_count} relative links checked")

    html = (ROOT / "index.html").read_text(encoding="utf-8")
    ids = set(re.findall(r'\bid="([^"]+)"', html))
    pages = set(re.findall(r'<section class="page" id="([^"]+)"', html))

    # Local file references exist
    refs = set(re.findall(r'(?:href|src)="([^"]+)"', html))
    local = [r for r in refs if not re.match(r"^(#|https?:|mailto:|data:)", r)]
    for r in local:
        if not (ROOT / r).exists():
            fail(f"index.html references missing file: {r}")
    print(f"html: {len(local)} local file references checked")

    # Hash links target a page (or an in-page anchor that exists)
    hashes = [r for r in refs if r.startswith("#")]
    bad = [h for h in hashes if h != "#" and h[1:] not in ids]
    for h in bad:
        fail(f"index.html hash link has no target: {h}")
    nav_targets = set(re.findall(r'href="#([^"]+)"[^>]*data-route="', html))
    missing_routes = nav_targets - pages
    for r in missing_routes:
        fail(f"nav link #{r} is not a page section")
    print(f"html: {len(hashes)} hash links, {len(pages)} page sections")

    # Icon sprite references
    symbols = set(re.findall(r'<symbol id="([^"]+)"', html))
    uses = set(re.findall(r'<use href="#([^"]+)"', html))
    for u in uses - symbols:
        fail(f"icon reference without symbol: #{u}")

    # GitHub blob links in index.html map to real files
    blobs = set(re.findall(r"https://github\.com/[^/]+/[^/]+/blob/[^/\"'\s#]+/([^\"'\s#]+)", html))
    missing = [b for b in blobs if not (ROOT / b).exists()]
    for b in missing:
        fail(f"index.html links to a repo file that does not exist: {b}")
    print(f"html: {len(blobs)} repo-file links checked")


def collect_external():
    urls = set()
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    urls.update(re.findall(r'(?:href|src|content)="(https?://[^"]+)"', html))
    for p in list(ROOT.glob("*.md")) + list((ROOT / "docs").rglob("*.md")):
        text = p.read_text(encoding="utf-8")
        urls.update(re.findall(r"\]\((https?://[^)\s]+)\)", text))
        urls.update(re.findall(r"<(https?://[^>\s]+)>", text))
    cfg = (ROOT / "js" / "config.js").read_text(encoding="utf-8")
    urls.update(re.findall(r'"(https?://[^"]+)"', cfg))
    return sorted(u for u in urls if "github.com/matx104/PAK-MESH/" not in u)


def check_external(strict):
    urls = collect_external()
    print(f"external: probing {len(urls)} URLs …")
    bad = 0
    for u in urls:
        req = urllib.request.Request(u, headers={"User-Agent": UA}, method="GET")
        try:
            with urllib.request.urlopen(req, timeout=20) as r:
                code = r.status
        except urllib.error.HTTPError as e:
            code = e.code
        except Exception as e:  # noqa: BLE001
            code = f"ERR {type(e).__name__}"
        if code == 200:
            continue
        blocked = code in (401, 403, 405, 429, 503) or (isinstance(code, str) and code.startswith("ERR")) or code == 999
        msg = f"  {code}  {u}"
        if code in (404, 410):
            bad += 1
            (fail if strict else warnings).append(f"external link dead ({code}): {u}")
        elif blocked:
            warnings.append(f"external link not machine-checkable ({code}): {u}")
        else:
            warnings.append(msg.strip())
    print(f"external: {bad} dead, {len(warnings)} warnings")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--external", action="store_true", help="probe external URLs")
    ap.add_argument("--strict", action="store_true", help="treat dead/blocked external links as failures")
    a = ap.parse_args()
    check_json()
    check_secrets()
    check_internal()
    if a.external:
        check_external(a.strict)
    for w in warnings:
        print("WARN", w)
    for f in failures:
        print("FAIL", f)
    print(f"\n{'FAILED' if failures else 'OK'}: {len(failures)} failures, {len(warnings)} warnings")
    sys.exit(1 if failures else 0)


if __name__ == "__main__":
    main()
