"""Check rendered links, IDs, tab associations, local assets and bilingual entries."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import unquote, urlsplit
import re
import sys
sys.dont_write_bytecode = True
from preview import render, ROOT

class Audit(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.targets = set()
        self.errors = []
        self.files = set()

    def resource(self, value, directory):
        url = urlsplit(value)
        if url.scheme or url.netloc:
            return
        if not url.path:
            if url.fragment:
                self.targets.add(unquote(url.fragment))
            return
        file = (ROOT if value.startswith('/') else directory) / unquote(url.path).lstrip('/')
        if not file.is_file():
            self.errors.append("Missing file: " + value)
        self.files.add(file.resolve())

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        ident = attrs.get('id')
        if ident:
            if ident in self.ids:
                self.errors.append('Duplicate ID: ' + ident)
            self.ids.add(ident)
        for attr in ('src','href'):
            if attrs.get(attr):
                self.resource(attrs[attr], ROOT)
        for attr in ('aria-controls','aria-labelledby'):
            self.targets.update(attrs.get(attr,'').split())
        if ('data-en' in attrs) != ('data-zh' in attrs):
            self.errors.append('Translation missing on ' + tag + ' at ' + str(self.getpos()))

audit = Audit()
audit.feed(render())
audit.close()
for target in sorted(audit.targets-audit.ids):
    audit.errors.append('Missing anchor: #' + target)
for css in (ROOT/'assets/css').glob('*.css'):
    for value in re.findall(r'url\([\'"]?([^\'")]+)', css.read_text(encoding='utf-8')):
        audit.resource(value,css.parent)
for error in audit.errors:
    print(error)
print(f'{len(audit.ids)} unique IDs, {len(audit.files)} local assets, {len(audit.errors)} issues')
sys.exit(bool(audit.errors))
