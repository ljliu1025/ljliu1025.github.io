"""Build a double-click preview for this project's small set of Liquid tags.
The original Jekyll entry and source files remain the publishing source.
"""
import html
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
def read(name):
    return (ROOT/name).read_text(encoding='utf-8')

def expand(source):
    def include(match):
        item = read('_includes/' + match[1])
        return expand(item)
    source = re.sub(r'{%\s*include\s+([\w.-]+\.html)\s*%}', include, source)
    return re.sub(r'{%\s*(?:end)?raw\s*%}', '', source)

def render():
    config = dict(re.findall(r'^([\w-]+):[ \t]*"?(.*?)"?$', read('_config.yml'), re.M))
    main = re.sub(r'\A---\n.*?\n---\n', '', read('index.html'), count=1, flags=re.S)
    markup = expand(read('_layouts/default.html').replace('{{ content }}',main))
    markup = re.sub(r'{{\s*site\.(\w+)\s*}}', lambda m: html.escape(config[m[1]]), markup)
    if '{%' in markup or '{{ site.' in markup or '{{ content }}' in markup:
        raise ValueError('Unexpected template tags. Use Jekyll to preview.')
    return markup.replace('href="/assets/','href="assets/').replace('src="/assets/','src="assets/')

if __name__ == '__main__':
    (ROOT/'preview.html').write_text(render(),encoding='utf-8')
    print('Updated preview.html')
