"""Validate translations and embed them in a static Fiszka Pages release."""
import hashlib
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent


def unique_keys(items):
    result = {}
    for key, value in items:
        if key in result or key == '__proto__':
            raise ValueError(f'Invalid or repeated key: {key}')
        result[key] = value
    return result


def slots(text):
    return set(re.findall(r'\{(\w+)\}', text))


def ui_languages(folder=ROOT/'locales'):
    languages = {}
    for file in sorted(folder.glob('*.json'), key=lambda f: (f.stem != 'pl', f.stem)):
        data = json.loads(file.read_text(encoding='utf-8'), object_pairs_hook=unique_keys)
        if not re.fullmatch(r'[a-z]{2,3}(?:-[A-Z][a-z]{3})?(?:-(?:[A-Z]{2}|\d{3}))?', file.stem):
            raise ValueError(f'Invalid language tag in {file.name}')
        if not data['name'].strip() or data.get('dir', 'ltr') not in ('ltr','rtl'):
            raise ValueError(file.name)
        for key, value in data['messages'].items():
            if isinstance(value, dict):
                if 'other' not in value or set(value) - set('zero one two few many other'.split()):
                    raise ValueError(f'Invalid plural forms: {file.name}, {key}')
            # Translations are plain text inside HTML templates and double-quoted attributes.
            for text in value.values() if isinstance(value, dict) else [value]:
                if not isinstance(text, str) or not text.strip() or re.search(r'[<"]|&(?:#|\w+;)', text):
                    raise ValueError(f'Invalid text: {file.name}, {key}')
        languages[file.stem] = data
    base = languages['pl']['messages']
    if languages['en']['messages'].keys() != base.keys():
        raise ValueError('Different PL and EN keys: '+str(base.keys() ^ languages['en']['messages'].keys()))
    for code, data in languages.items():
        messages = data['messages']
        for key, value in messages.items():
            if key not in base or type(value) != type(base[key]):
                raise ValueError(f'Unknown key or type: {code}, {key}')
            plural = isinstance(value, dict)
            expected = slots(base[key]['other'] if plural else base[key])
            if any(slots(text) != expected for text in (value.values() if plural else [value])):
                raise ValueError(f'Check placeholders: {code}, {key}')
        if len(messages) < len(base):
            print(f'{code}: using Polish for {len(base)-len(messages)} missing translations')
    return json.dumps(languages, ensure_ascii=False, separators=(',',':')).replace('<',r'\u003c')


def refresh(root):
    # All Pages entry points and offline packs must agree on one build ID.
    catalog = ('const uiLocales=' + ui_languages(root/'locales')).encode()
    worker = root/'sw.js'
    sw = worker.read_bytes()
    old = re.search(rb"^const VERSION='([0-9a-f]{14})'", sw)[1]
    pages = [root/'index.html', *sorted(root.glob('*/index.html'))]
    packs = sorted(root.glob('pakiet-*.json'))
    files = {path:path.read_bytes() for path in pages + packs}
    if not packs or any(old not in buf for buf in files.values()):
        raise ValueError('Inconsistent release. Check the HTML files and offline packs.')
    changed = False
    for path in pages:
        original = files[path]
        html, n = re.subn(rb'^const uiLocales=[^\r\n]*', lambda _:catalog, original, flags=re.M)
        if n != 1:
            raise ValueError(f'Expected one language catalog in {path}')
        changed |= original != html
        files[path] = html
    if not changed:
        print('Translations are up to date.')
        return
    new = hashlib.sha256(old + catalog).hexdigest()[:14].encode()
    files[worker] = sw
    for path, data in files.items():
        path.write_bytes(data.replace(old, new, 1))
    print('Updated translations and offline build', new.decode())


if __name__ == '__main__':
    refresh(ROOT)
