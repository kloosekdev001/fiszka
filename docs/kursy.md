# Kursy Fiszki z pliku JSON

Ten przewodnik opisuje tworzenie pojedynczego kursu w formacie wymiany **Fiszka v2**. Plik można wygenerować modelem językowym, napisać w edytorze tekstu albo zbudować skryptem. Pytania służą jednocześnie do quizu i do fiszek. Eksport całej biblioteki opisano w sekcji [Import, kopie i kursy wbudowane](#import-kopie-i-kursy-wbudowane).

Możesz prywatnie tworzyć i sprawdzać własne pliki JSON. Udostępniaj tylko treści, do których masz odpowiednie prawa. Prywatną edycję kursu wbudowanego zachowaj do własnej nauki. Prace nad kodem aplikacji wymagają [odrębnej zgody autora](../LICENSE).

## Najkrótsza droga od materiału do kursu

1. Przekaż modelowi ten dokument, [przykład z astronomii](kurs-przyklad.json), własne materiały źródłowe i prompt poniżej. Jeśli model nie otwiera linków, wklej treść plików.
2. Zapisz odpowiedź jako plik UTF-8 z rozszerzeniem `.json`. Sprawdź poprawność merytoryczną kluczy, również przy pytaniach wielokrotnego wyboru.
3. Uruchom [walidator](../tools/sprawdz_kurs.py) opisany poniżej. Generowanie i kontrola struktury odbywają się poza aplikacją.
4. Aby korzystać z pliku na swoim urządzeniu, otwórz [Fiszkę](https://kloosekdev001.github.io/fiszka/telefon/), wybierz **☰ → Wczytaj kurs**, wskaż plik, sprawdź podgląd i wybierz **Dodaj kurs**. Odbiorcy mogą wczytać ten sam plik. Samo zapisanie go w repozytorium nie dodaje kursu do bibliotek użytkowników.

## Prompt do skopiowania

```text
Przygotuj jeden kurs w formacie Fiszka JSON v2. Wykorzystaj załączony
przewodnik kursy.md i kurs-przyklad.json jako wzór struktury.

Temat: [temat i zakres]
Kategoria: [np. Nauka]
Odbiorca: [wiek i poziom]
Liczba zagadnień: [np. 6]
Liczba pytań: [np. 12, w tym 3 wielokrotnego wyboru]
Język treści: [np. polski]
Materiały źródłowe: [wklej tutaj lub załącz pliki]

Zwróć wyłącznie poprawny obiekt JSON, bez bloków Markdown i komentarzy.
Użyj pól format="Fiszka", version=2, kind="course", category, images=[]
oraz courses z jednym obiektem zawierającym name, lessons i cards.
Każdy wpis lessons ma title, topic, text i img=null. Tekst ma samodzielnie
wyjaśniać zagadnienie przed quizem. Pogrupuj wpisy wspólnymi wartościami topic.
Każda karta ma prompt, odpowiedzi answers, key, lesson, img=null oraz info.
Podawaj 4 różne odpowiedzi o podobnej długości. Pytanie ma być zrozumiałe
także bez widocznych odpowiedzi, bo posłuży jako przód fiszki. Nie używaj
odpowiedzi typu „A i C” lub „wszystkie powyższe”. Urozmaicaj pozycje
prawidłowych odpowiedzi. W info wyjaśnij dlaczego odpowiedź jest poprawna.
W key podaj tablicę wszystkich poprawnych indeksów liczonych od zera.
W lesson podaj liczony od zera indeks właściwego wpisu lessons.
Każdy wpis powinien mieć co najmniej jedno powiązane pytanie.
Nie wymyślaj faktów, linków ani źródeł. Jeśli brakuje materiału,
poproś o uzupełnienie przed wygenerowaniem pliku.
Przed zwróceniem JSON sprawdź zakres indeksów, kompletność kluczy, liczbę
odpowiedzi, brak duplikatów i zgodność pytań ze źródłami.
```

## Model danych

```text
plik
├── category                opcjonalna nazwa grupy w bibliotece
├── images[]                obrazy wspólne dla całego pliku
└── courses[0]
    ├── lessons[]           baza wiedzy
    │   └── img ──────────► images[i]
    └── cards[]             quiz i fiszki
        ├── lesson ───────► lessons[j]
        ├── img ──────────► images[k]
        ├── answers[]       proponowane odpowiedzi
        └── key[] ────────► pozycje w answers tej karty
```

**Wszystkie indeksy liczymy od zera.** Gdy `answers` zawiera `["Mars", "Saturn", "Ziemia", "Jowisz"]`, klucz `[0, 2]` wybiera Marsa i Ziemię. Wartość `"lesson": 0` łączy pytanie z pierwszym zagadnieniem. Po zmianie kolejności tablic przelicz powiązania. Wiele pytań może wskazywać tę samą lekcję.

### Plik i kurs

| Pole | Typ i reguły |
| --- | --- |
| `format`, `version`, `kind` | Dokładnie `"Fiszka"`, liczba `2`, `"course"`. Wersja formatu jest niezależna od wersji aplikacji. |
| `category` | Opcjonalna nazwa kategorii do 60 znaków. Od 2.10.0 importer dopasuje istniejącą lub doda nową wraz z kursem. Pominięcie oznacza „Bez kategorii”. |
| `images` | Obowiązkowa tablica. Wstaw `[]`, jeśli kurs nie ma ilustracji. |
| `courses` | Tablica z dokładnie jednym obiektem. |
| `courses[0].name` | Niepusta nazwa. Dla zgodności z edytorem używaj do 200 znaków. Importer dopuszcza 300. |
| `lessons`, `cards` | Obie tablice muszą istnieć. Jedna może być pusta. Przy pustej tablicy kart potrzebujesz dostępnej bazy wiedzy. |
| `studyDisabled` | Opcjonalne `true` ukrywa bazę wiedzy. Wymaga przynajmniej jednej karty. |
| `language` | Opcjonalne `"en"`, `"it"` lub `"es"` włącza obsługę wymowy tego języka i kierunki tłumaczenia na fiszkach. Odsłuch zależy od głosów dostępnych na urządzeniu. Język interfejsu jest osobnym ustawieniem. |

### Zagadnienie w lessons

| Pole | Wymaganie i limit |
| --- | --- |
| `title` | Obowiązkowy, niepusty tekst do 1000 znaków. |
| `img` | Obowiązkowy indeks w `images` lub `null`. |
| `topic` | Opcjonalny temat do 300 znaków. Wspólna nazwa grupuje zagadnienia w obrębie kursu. |
| `text`, `note`, `source` | Objaśnienie do 16 000, uwaga do 4000, źródło do 1000 znaków. Podawaj wyłącznie sprawdzone źródła. |
| `code` | Opcjonalne oznaczenie do 160 znaków. |
| `second`, `meaning` | Opcjonalna para, odpowiednio do 1000 i 3000 znaków. Uzupełniaj oba pola razem. |

Dla rozmówek użyj obcego zwrotu w `title`, tłumaczenia w `text` i opcjonalnie drugiej pary w `second` oraz `meaning`.

### Pytanie w cards

| Pole | Wymaganie i limit |
| --- | --- |
| `prompt` | Obowiązkowe pytanie do 1000 znaków. |
| `answers` | Dokładnie 4, 6 albo 8 niepustych tekstów po maksymalnie 500 znaków. Importer pomija wielkość liter i skrajne spacje przy wykrywaniu duplikatów. |
| `key` | Niepusta tablica unikalnych liczb całkowitych od 0 do długości `answers` minus 1. Jeden indeks daje wybór jednokrotny, kilka daje wielokrotny. |
| `img` | Obowiązkowy indeks w `images` lub `null`. Może wskazywać ten sam obraz co lekcja. |
| `lesson` | Opcjonalny indeks w `lessons`. Bez powiązania **pomiń pole**. Wartość `null` jest tu błędem. |
| `hint`, `info` | Opcjonalna podpowiedź do 1000 oraz wyjaśnienie po odpowiedzi do 3000 znaków. |
| `topic`, `phrase` | Opcjonalny podpis pytania do 200 oraz zwrot do odczytania do 1000 znaków. |

Na przodzie fiszki widnieje pytanie, na odwrocie prawidłowe odpowiedzi i wyjaśnienie. W quizie punkt wymaga dokładnego zestawu zaznaczeń. Pola `multi`, `id` i `lessonId` tworzy aplikacja. Limity długości stosują reguły JavaScript, czyli liczbę jednostek UTF-16. Niektóre emoji zajmują dwie jednostki.

## Ilustracje offline

W każdym obiekcie lekcji i karty wpisz jawne `"img": null` albo numer obrazu. Do `images` wstawiaj pełne adresy danych PNG, JPEG lub WebP w Base64. Każdy obraz umieść w tablicy raz. Plik ma limit 64 MiB łącznie z Base64. Obraz po zdekodowaniu może mieć maksymalnie 20 milionów pikseli.

Najpierw wygeneruj kurs bez obrazów. Potem dodaj własny plik, np. tym kodem Pythona uruchomionym w folderze z kursem i grafiką.

```python
import base64, json
from pathlib import Path

kurs = json.loads(Path("kurs.json").read_text(encoding="utf-8"))
obraz = base64.b64encode(Path("planeta.png").read_bytes()).decode("ascii")
nr = len(kurs["images"])
kurs["images"].append("data:image/png;base64," + obraz)
kurs["courses"][0]["lessons"][0]["img"] = nr
kurs["courses"][0]["cards"][0]["img"] = nr
Path("kurs-z-obrazem.json").write_text(
    json.dumps(kurs, ensure_ascii=False, indent=2), encoding="utf-8"
)
```

## Kontrola bez klikania

Z katalogu repozytorium uruchom skrypt w Pythonie 3.9 lub nowszym. Używa wyłącznie biblioteki standardowej.

```sh
python tools/sprawdz_kurs.py docs/kurs-przyklad.json
python tools/sprawdz_kurs.py kurs.json drugi-kurs.json
```

W Windows możesz użyć `py -3` zamiast `python`. Kod wyjścia 0 oznacza poprawną strukturę, 1 oznacza co najmniej jeden błędny plik. Skrypt wskazuje miejsce błędu, np. `cards[2].key[0]`. Sprawdza opisany tu profil autorski, odrzuca nieznane pola i sprawdza nagłówki obrazów. Pełne dekodowanie obrazu i limit pikseli sprawdza przeglądarka. Ocenę treści, praw autorskich oraz poprawności merytorycznej trzeba wykonać osobno.

## Import, kopie i kursy wbudowane

- `kind: "course"` tworzy niezależny kurs użytkownika. Przy imporcie identyczna treść jest pomijana. Różne kursy o tej samej nazwie dostają kolejny numer. Zmiana samej kategorii odbywa się w bibliotece.
- Eksport pojedynczego kursu pomija prywatną organizację biblioteki. Pole `category` można dodać w pliku autorskim. Kopia nauki (`kind: "backup"`) zawiera własne kursy, prywatne edycje, wyniki, ewentualną próbę i katalog kategorii.
- Od wersji 2.17.0 [eksport wszystkich kursów](../README.md#eksport-wszystkich-kursów) tworzy plik JSON o polach `version: 2` i `kind: "library"`. Tablica `courses` zawiera kursy własne i po jednej wersji każdego kursu wbudowanego. Wszystkie korzystają ze wspólnej tablicy `images`. Materiały ukryte w kursie również trafiają do pliku. Pole `categories.courses` odpowiada kolejności kursów. Domyślnie `progress` ma wartość `false`, `scores` jest puste, a `session` jest pominięte. Po włączeniu eksportu postępów `session.owner` może wskazywać indeks kursu własnego.
- Pole `builtin` identyfikuje kurs wbudowany. Jeśli użytkownik zmienił ten kurs, do paczki trafia jego prywatna wersja. Oryginał oznaczony `original: true` jest pomijany podczas importu, aby zachować aktualizacje wbudowanych treści i lokalne zmiany. Zastąpienie innej prywatnej wersji wymaga zaznaczenia opcji w podglądzie. Limit pliku wynosi 64 MiB łącznie z obrazkami po zakodowaniu. Walidator i prompt powyżej dotyczą pojedynczego kursu.

### Publikacja przez autora lub za jego zgodą

- Żeby udostępnić gotowy kurs w repozytorium, dodaj sprawdzony plik np. w `docs/kursy/` oraz link do pobrania. Po imporcie kurs jest lokalny i pozostaje dostępny po aktualizacji aplikacji.
- Stały kurs wbudowany wymaga nowej kompilacji PWA. To repozytorium publikuje wynik kompilacji. W projekcie źródłowym nadaj stały klucz w `builtins.js`, zdefiniuj działy i ich pytania, dodaj materiał do katalogu wiedzy oraz połącz karty z identyfikatorami lekcji. Zarejestruj widok nauki, uruchamianie quizu, wpis w `library()`, kategorię w `categories.js` i tłumaczenia w `locales/`. Dodaj grafiki do kompilacji i zasobów offline. Wygeneruj wydanie przez `build.py`, sprawdź je offline i opublikuj razem strony, `sw.js` oraz pakiety zasobów o tym samym identyfikatorze wydania. Zachowuj klucze dotychczasowych kursów i działów ze względu na ulubione i prywatne edycje.

Kod importera w opublikowanym `index.html` znajdziesz po nazwach funkcji `unpackFile`, `unpackCourse`, `validateImage` i `previewImport`. Eksport realizuje `portableFile`, a widok fiszki powstaje w `flashContent`.


## Projektowanie fiszek dwukierunkowych

Każda karta obsługuje oba kierunki bez powielania pytań w pliku. Zwykła fiszka pokazuje `prompt` i obrazek, a po odwróceniu poprawne odpowiedzi z `answers` wskazane przez `key`. W przeciwnym kierunku wszystkie poprawne odpowiedzi widać razem, a pytanie, ilustrację i wyjaśnienie dopiero po odsłonięciu. Stosuj samodzielne, jednoznaczne odpowiedzi. Samo „tak” może pasować do wielu pytań.

Dla kursu z `language` użyj polskiego zwrotu w `prompt` i obcego odpowiednika w poprawnej odpowiedzi. Przykładowo przy `language` równym `it` wpisz „książka” i „il libro”. Jeżeli zaczynasz od obcego słowa, powtórz je w polu `phrase` i podaj polskie znaczenie w poprawnej odpowiedzi. Wybór kierunku zmienia widok fiszki. Quiz zachowuje treść i klucz odpowiedzi z pliku.

## Ćwiczenia głosowe od wersji 2.14.0

Kurs z polem `language` równym `en`, `es` lub `it` udostępnia też ćwiczenia **Powtórz** i **Przetłumacz**. Nie trzeba dodawać plików audio. Zapisuj dokładnie to, co użytkownik ma powiedzieć, razem z wymaganym rodzajnikiem. Wyjaśnienia i wskazówki umieszczaj w `info`. Każdy poprawny wariant tłumaczenia na język obcy zapisuj jako osobną poprawną odpowiedź. Ucząc się głosowo, wystarczy wypowiedzieć jeden z wariantów. W quizie wielokrotnego wyboru nadal trzeba wskazać wszystkie poprawne odpowiedzi.

Rozpoznawanie pomija wielkość liter i typową interpunkcję, zachowuje jednak litery ze znakami diakrytycznymi. Przykładowo „¡Sí!” odpowiada „sí”, ale „si” to inne słowo. Nie ma automatycznej oceny synonimów ani akcentu. Obsługa mikrofonu zależy od przeglądarki.
