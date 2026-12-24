# Fiszka

Fiszka to aplikacja do nauki z materiałów, quizów i fiszek. Jej autorem jest Kloosek. Działa w przeglądarce, a po pobraniu zasobów również offline. Kursy użytkownika i postępy są przechowywane lokalnie.

- [Otwórz Fiszkę](https://kloosekdev001.github.io/fiszka/telefon/)
- [Instalacja na Androidzie i iPhonie](https://kloosekdev001.github.io/fiszka/telefon/?instalacja=1)
- [Tworzenie kursów w JSON, struktura danych i prompt dla LLM](docs/kursy.md)
- [Przykładowy kurs](docs/kurs-przyklad.json) · [Pobierz treść JSON](https://raw.githubusercontent.com/kloosekdev001/fiszka/main/docs/kurs-przyklad.json)
- [Sprawdzanie plików kursów bez uruchamiania Fiszki](tools/sprawdz_kurs.py)
- [Źródła materiałów](ZRODLA.md)

## Organizacja biblioteki

Filtr kategorii działa zarówno dla całej biblioteki, jak i dla ulubionych. Wybierz folder z plusem, żeby dodać kategorię, zmienić jej nazwę lub ją usunąć. Wybierz nazwę kategorii na karcie kursu, aby przenieść go do innej grupy. Usunięcie kategorii zachowuje kursy i ich postępy. Pełna kopia zapasowa obejmuje kategorie i przypisania.

## Kierunek nauki na fiszkach

Wybierz kierunek na pasku obok ikon fiszek i quizu. Zmiana działa od bieżącej karty. Odwrócona karta pokazuje najpierw wszystkie poprawne odpowiedzi, a po odkryciu pytanie i ewentualny obrazek. Przy odpowiedzi takiej jak „tak” lub „nie” łatwiej uczyć się od strony pytania. W układzie okresowym możesz też wybrać na początku parę nazwa–symbol lub nazwa–liczba atomowa w obu kierunkach.

W kursach językowych kierunek określają kody języków. Na przykład PL → IT oznacza, że widzisz polski tekst i przypominasz sobie włoski odpowiednik. W kursach „Angielski od podstaw”, „Hiszpański od podstaw” i „Włoski od podstaw” opcja **Luki** pozwala przećwiczyć jedną formę w zdaniu. Otwórz **Plan nauki**, aby zobaczyć sześć etapów od rodzaju i liczby po czasy. Każdy dział obejmuje sześć ćwiczeń.

## Słownictwo angielskie i hiszpańskie

W kategorii **Języki obce** znajdziesz po 100 zestawów każdego języka. Zestawy 1–12 obejmują codzienne tematy, m.in. rodzinę, podróże i zakupy. Kolejne zestawy zawierają słowa uporządkowane w przybliżeniu od częstszych do rzadszych. Wybierz 5, 10 lub 20 kart i kierunek PL → EN, EN → PL, PL → ES lub ES → PL. Wyszukiwarka obejmuje wszystkie zestawy otwartego kursu. [Jak dobrano słowa i na jakiej licencji je udostępniono](ZRODLA.md#słownictwo-angielskie-i-hiszpańskie).

## Zgłaszanie problemu

Wybierz **☰ → Historia błędów**. Otwórz wpis i skopiuj raport lub pobierz plik TXT. Do zgłoszenia dopisz, co zostało zrobione tuż przed błędem oraz jaki był oczekiwany wynik. Przed wysłaniem zrzutu ekranu sprawdź, co widać w tle.

Historia obejmuje do 20 ostatnich awarii na urządzeniu. Fiszka nie wysyła jej automatycznie. Przy zablokowanym zapisie pobierz raport przed zamknięciem strony.
