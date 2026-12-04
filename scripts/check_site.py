"""Validate local image, stylesheet and script references and duplicate IDs."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import unquote, urlsplit
import sys
root = Path(__file__).resolve().parents[1]
class Audit(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.errors = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        ident = attrs.get("id")
        if ident:
            if ident in self.ids:
                self.errors.append("Duplicate ID: " + ident)
            self.ids.add(ident)
        for key in ("src", "href"):
            value = attrs.get(key, "")
            if not value or value.startswith(("#", "//", "data:", "{{")):
                continue
            url = urlsplit(value)
            if url.scheme or url.netloc or not url.path:
                continue
            if not (root / unquote(url.path).lstrip("/")).is_file():
                self.errors.append("Missing file: " + value)
audit = Audit()
for file in [root / "index.html", *sorted((root / "_layouts").glob("*.html")), *sorted((root / "_includes").glob("*.html"))]:
    audit.feed(file.read_text(encoding="utf-8"))
for error in audit.errors:
    print(error)
print(f"{len(audit.ids)} unique IDs; {len(audit.errors)} issues")
sys.exit(bool(audit.errors))
