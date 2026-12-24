"""Sprawdza profil autorski JSON v2 opisany w docs/kursy.md. Python 3.9+."""
import argparse
import base64
import json
from pathlib import Path
import re
import sys


def require(ok, path, message):
    if not ok:
        raise ValueError(f"{path} — {message}")


def unique(pairs):
    result = {}
    for key, value in pairs:
        require(key not in result, key, "powtórzony klucz JSON")
        result[key] = value
    return result


def fields(obj, path, required, optional=()):
    require(isinstance(obj, dict), path, "oczekiwano obiektu")
    for key in required:
        require(key in obj, path, f"brak pola {key}")
    for key in obj:
        require(key in required or key in optional, path, f"nieznane pole {key}")


def text(value, path, limit, required=True):
    require(isinstance(value, str), path, "oczekiwano tekstu")
    require(not required or value.strip(), path, "pusty tekst")
    require(len(value.encode("utf-16-le")) // 2 <= limit, path, f"limit {limit} jednostek UTF-16")


def index(n, path, size):
    require(type(n) is int and 0 <= n < size, path, f"indeks poza tablicą o długości {size}")


def validate(data):
    fields(data, "$", ["format", "version", "kind", "images", "courses"], ["category"])
    require((data["format"], data["version"], data["kind"]) == ("Fiszka", 2, "course"), "$", "oczekiwano Fiszka / 2 / course")
    if "category" in data:
        text(data["category"], "category", 60)
    images = data["images"]
    require(isinstance(images, list), "images", "oczekiwano tablicy")
    for i, url in enumerate(images):
        path = f"images[{i}]"
        match = isinstance(url, str) and re.fullmatch(r"data:image/(png|jpeg|webp);base64,([A-Za-z0-9+/]+=*)", url)
        require(match, path, "oczekiwano PNG, JPEG lub WebP w postaci data URL")
        try:
            raw = base64.b64decode(match[2], validate=True)
        except ValueError as exc:
            raise ValueError(f"{path} — wadliwe Base64") from exc
        magic = {"png": raw.startswith(b"\x89PNG\r\n\x1a\n"), "jpeg": raw.startswith(b"\xff\xd8\xff"),
                 "webp": raw[:4] == b"RIFF" and raw[8:12] == b"WEBP"}
        require(magic[match[1]], path, "nagłówek obrazu nie pasuje do typu")
    require(isinstance(data["courses"], list) and len(data["courses"]) == 1, "courses", "wymagany jeden kurs")
    q = data["courses"][0]
    fields(q, "courses[0]", ["name", "lessons", "cards"], ["language", "studyDisabled"])
    text(q["name"], "name", 200)
    if "language" in q:
        require(q["language"] in ("en", "es", "it"), "language", "dozwolone en, es lub it")
    require(type(q.get("studyDisabled", False)) is bool, "studyDisabled", "oczekiwano true lub false")
    lessons, cards = q["lessons"], q["cards"]
    require(isinstance(lessons, list) and isinstance(cards, list), "courses[0]", "lessons i cards muszą być tablicami")
    require(cards or (lessons and not q.get("studyDisabled")), "courses[0]", "brak materiałów i pytań do wyświetlenia")
    lesson_limits = dict(topic=300, code=160, text=16000, source=1000, second=1000, meaning=3000, note=4000)
    card_limits = dict(topic=200, hint=1000, info=3000, phrase=1000)
    for name, items, limits in [("lessons", lessons, lesson_limits), ("cards", cards, card_limits)]:
        for i, item in enumerate(items):
            path = f"{name}[{i}]"
            lesson = name == "lessons"
            required = ["title", "img"] if lesson else ["prompt", "answers", "key", "img"]
            fields(item, path, required, list(limits) + ([] if lesson else ["lesson"]))
            if item["img"] is not None:
                index(item["img"], path + ".img", len(images))
            for key, limit in limits.items():
                if key in item:
                    text(item[key], f"{path}.{key}", limit, not lesson and key in ("topic", "phrase"))
            if lesson:
                text(item["title"], path + ".title", 1000)
                require(bool(item.get("second", "").strip()) == bool(item.get("meaning", "").strip()), path, "second i meaning występują razem")
                continue
            text(item["prompt"], path + ".prompt", 1000)
            if "lesson" in item:
                index(item["lesson"], path + ".lesson", len(lessons))
            answers, keys = item["answers"], item["key"]
            require(isinstance(answers, list) and len(answers) in (4, 6, 8), path + ".answers", "wymagane 4, 6 lub 8 odpowiedzi")
            for j, answer in enumerate(answers):
                text(answer, f"{path}.answers[{j}]", 500)
            require(len({a.strip().lower() for a in answers}) == len(answers), path + ".answers", "powtórzone odpowiedzi")
            require(isinstance(keys, list) and keys, path + ".key", "brak poprawnych odpowiedzi")
            for j, key in enumerate(keys):
                index(key, f"{path}.key[{j}]", len(answers))
            require(len(set(keys)) == len(keys), path + ".key", "powtórzony indeks")
    return f"{q['name']} — materiały {len(lessons)}, pytania {len(cards)}, obrazy {len(images)}"


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pliki", type=Path, nargs="+")
    failed = False
    for file in parser.parse_args().pliki:
        try:
            require(file.stat().st_size <= 64 * 1024**2, file, "plik przekracza 64 MiB")
            print("OK", file, validate(json.loads(file.read_text(encoding="utf-8-sig"), object_pairs_hook=unique)))
        except (ValueError, OSError, RecursionError) as error:
            failed = True
            print("BŁĄD", file, error, file=sys.stderr)
    sys.exit(int(failed))
