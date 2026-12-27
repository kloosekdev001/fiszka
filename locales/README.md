# Języki interfejsu Fiszki

Wybierz język przy ikonie globusa w górnym pasku. Aplikacja zapamiętuje kod języka w pamięci lokalnej pod kluczem `fiszka-ui-language`. Domyślny język to polski. Własne nazwy, treść kursów, pytania, odpowiedzi, historia i język wymowy są niezależne od tego ustawienia.

## Dodawanie języka w repozytorium GitHub Pages

Poniższa instrukcja jest przeznaczona dla autora i osób, którym udzielił zgody na modyfikowanie aplikacji zgodnie z [licencją Fiszki](../LICENSE).

1. Skopiuj [en.json](en.json) do tego samego katalogu i nadaj plikowi nazwę zgodną z kodem języka, np. `de.json` lub `pt-BR.json`. Zapisz plik w UTF-8.
2. Wpisz nazwę języka w polu `name`, np. `Deutsch`. W obiekcie `messages` tłumacz wartości, zachowując klucze i pola zastępcze, np. `{n}`. Używaj zwykłego tekstu i typograficznych cudzysłowów. Dla języków pisanych od prawej do lewej możesz ustawić `"dir": "rtl"` obok `name`.
3. Otwórz terminal w katalogu głównym pobranego repozytorium. W systemie Windows uruchom `py -3 update_locales.py`, a w macOS lub Linuksie `python3 update_locales.py`. Wystarczy Python 3.9 lub nowszy. Skrypt sprawdza słowniki, osadza je w stronach i aktualizuje identyfikator pamięci offline.
4. Sprawdź aplikację lokalnie, np. poleceniem `py -3 -m http.server 8000` i pod adresem [localhost:8000/telefon/](http://localhost:8000/telefon/). Sprawdź wybór języka, liczebniki, edytor, quiz i tryb offline.
5. Wyślij do GitHuba nowy słownik oraz wszystkie zmienione pliki `index.html`, `pakiet-*.json` i `sw.js` w jednym zatwierdzeniu. Dopiero po tej aktualizacji zainstalowana aplikacja pobierze język.

## Przykład częściowego słownika

```json
{
  "name": "Deutsch",
  "messages": {
    "library": "Bibliothek",
    "practice": "Üben",
    "results": "Ergebnisse",
    "questionCount": {
      "one": "{n} Frage",
      "other": "{n} Fragen"
    }
  }
}
```

Dla pominiętych kluczy nowego słownika Fiszka wyświetla polskie teksty. Wartości pozostawione po angielsku w kopii pliku pozostaną angielskie. Do wyboru form liczebników służy `Intl.PluralRules`. Użyj kategorii właściwych dla języka, zawsze z formą `other`. Usunięcie słownika dodatkowego języka i ponowne uruchomienie skryptu przywraca polski u osób korzystających z tego języka po aktualizacji aplikacji.
