"""Run from the root after editing translations."""
import json
import re
from pathlib import Path

def messages(locale):
    data = json.loads(Path('_locales', locale, 'messages.json').read_text(encoding='utf-8'))
    assert all(item['message'].strip() for item in data.values()), locale
    return set(data)

keys = messages('en')
for locale in 'en nl de fr es pt_BR ja ko zh_CN'.split():
    assert messages(locale) == keys, locale
    suffix = locale.replace('_', '-')
    path = Path('README.md' if locale == 'en' else f'docs/i18n/README.{suffix}.md')
    for link in re.findall(r'\]\(([^)]+)\)|src="([^"]+)"', path.read_text(encoding='utf-8')):
        target = ''.join(link)
        if not target.startswith('https://'):
            assert (path.parent / target).is_file(), (path, target)
