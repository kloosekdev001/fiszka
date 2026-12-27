# Fiszka

Fiszka to aplikacja do nauki z materiałów, quizów i fiszek. Jej autorem jest Kloosek. Działa w przeglądarce, a po pobraniu zasobów również offline. Kursy użytkownika i postępy są przechowywane lokalnie.

**[Warunki korzystania](LICENSE)** · Fiszka i objęte licencją kursy są bezpłatne wyłącznie do prywatnej, niekomercyjnej nauki. Możesz zainstalować aplikację, używać jej offline i przenosić swoje postępy między urządzeniami. Kopiowanie lub modyfikowanie kodu, publikacja kopii, rozpowszechnianie wbudowanych materiałów i wykorzystanie komercyjne wymagają uprzedniej zgody autora, z uwzględnieniem wyjątków w licencji. [Materiały na odrębnych zasadach](ZRODLA.md) zachowują własne warunki.

- [Otwórz Fiszkę](https://kloosekdev001.github.io/fiszka/telefon/)
- [Instalacja na Androidzie i iPhonie](https://kloosekdev001.github.io/fiszka/telefon/?instalacja=1)
- [Tworzenie kursów w JSON, struktura danych i prompt dla LLM](docs/kursy.md)
- [Przykładowy kurs](docs/kurs-przyklad.json) · [Pobierz treść JSON](https://raw.githubusercontent.com/kloosekdev001/fiszka/main/docs/kurs-przyklad.json)
- [Sprawdzanie plików kursów bez uruchamiania Fiszki](tools/sprawdz_kurs.py)
- [Źródła materiałów](ZRODLA.md)

## Zaproszenie do kursu

W kursie stuknij **ikonę udostępniania obok strzałki powrotu**. Jest dostępna także na pasku quizu, fiszek i ćwiczeń głosowych. Otwiera zaproszenie do całego kursu wbudowanego lub przygotowuje plik całego kursu własnego. Możesz zamknąć okno i kontynuować naukę od tego samego pytania.

Wybierz **☰ → Udostępnij aplikację** i wskaż kurs w polu **Co chcesz udostępnić?**. Gdy otworzysz okno z kursu wbudowanego, Fiszka od razu zaznaczy ten kurs. Możesz też wybrać ogólną instrukcję instalacji.

- Wybierz **Udostępnij**, jeśli przeglądarka obsługuje systemowe udostępnianie, albo skopiuj zaproszenie. Odznacz **Dołącz instrukcję, opis i podpis autora**, aby wysłać sam adres.
- W **☰ → Kod QR i link** możesz wybrać ten sam cel i pokazać kod drugiej osobie.
- Link otwiera ekran kursu. Odbiorca może rozpocząć naukę w przeglądarce bez instalacji. Przykładowe zaproszenia prowadzą do kursów [Włoski w podróży](https://kloosekdev001.github.io/fiszka/wloski/), [Włoski od podstaw](https://kloosekdev001.github.io/fiszka/wloski/?kurs=podstawy) oraz [Włoski · 2000 słów](https://kloosekdev001.github.io/fiszka/wloski/?kurs=2000).
- Linki dotyczą kursów wbudowanych. Wyniki i prywatne zmiany zostają u nadawcy. Jeśli chcesz przekazać własny materiał i masz prawo udostępnić całą jego zawartość, wybierz go w grupie **Moje kursy i zmiany · plik**, a następnie wybierz **Przygotuj plik kursu**. Odbiorca może wczytać plik przez **☰ → Wczytaj kurs**.

## Prawo jazdy w Polsce

- [Kategoria B](https://kloosekdev001.github.io/fiszka/samochod/) obejmuje 192 pytania w 24 działach.
- [Kategoria A](https://kloosekdev001.github.io/fiszka/motocykl/?kat=A) i [kategoria A2](https://kloosekdev001.github.io/fiszka/motocykl/?kat=A2) mają po 176 pytań w 22 działach. Każda zawiera 16 pytań właściwych dla kategorii i 160 wspólnych. Zaproszenie wysłane z kursu otwiera wybraną kategorię.

### Skrzyżowania krok po kroku

W każdym z trzech kursów wybierz **Skrzyżowania krok po kroku**. Kierujesz pojazdem A od dołu rysunku. Na początek porównaj sytuacje 5 i 6 z trzema pojazdami. Następnie sprawdź, co zmienia przebieg grubej linii na tabliczce w sytuacjach 11 i 12. W przykładach 23 i 24 poszukaj różnicy w oznakowaniu ronda.

1. Ustal, czy ruchem kieruje uprawniona osoba. Sprawdź sygnały, znaki i tabliczki. Odróżnij włączanie się do ruchu od wjazdu na skrzyżowanie.
2. Prześledź kierunki ruchu. Patrząc z miejsca każdego kierującego, sprawdź jego prawą stronę. Uwzględnij lewoskręt, tramwaje, pieszych i rowerzystów.
3. Wybierz **Pokaż rozwiązanie**. Kolor pokazuje planowany tor omawianego pojazdu. Przechodź do kolejnych kroków i sprawdź wniosek. W przykładzie 9 zobaczysz, dlaczego czasem możliwych jest kilka kolejności.
4. W quizie po sprawdzeniu odpowiedzi i na odwrocie fiszki użyj **Zobacz krok po kroku**, aby wrócić do objaśnienia bez przerywania nauki.

Schematy są uproszczone. Zakładamy, że pojazdy zbliżają się jednocześnie, jeśli opis nie podaje inaczej. Zawsze upewnij się, że inni faktycznie ustępują, tor jest wolny, a za skrzyżowaniem jest miejsce.

### Ćwiczenia

- Rozwiń temat i przeczytaj osiem krótkich lekcji. Przećwicz dział w quizie lub na fiszkach. Przycisk **Losuj** na ekranie kursu wybiera po jednym pytaniu z każdego działu.
- Po jeździe z instruktorem zaznacz wykonane ćwiczenia. Odhaczenia są zapamiętywane w tej przeglądarce osobno dla B, A i A2. Kopia kursów ich nie obejmuje.
- W kalkulatorze DMC dla B wpisz 2750 kg dla auta i 750 kg dla przyczepy. Zmień drugą liczbę na 760 i sprawdź, dlaczego zmienił się wymagany zakres uprawnień.
- W kalkulatorze A2 sprawdź motocykl o mocy 35 kW i masie własnej 174 kg. Zmień masę na 175 kg i porównaj wyniki.

Kalkulatory weryfikują wybrane limity liczbowe. Sprawdź również dokumentację pojazdów i warunki techniczne. Kursy są autorskimi materiałami do nauki. Pytania nie pochodzą z oficjalnej bazy egzaminacyjnej WORD. [Zobacz źródła](ZRODLA.md).

## Wędkarstwo · przygotowanie do egzaminu na kartę

[Otwórz kurs](https://kloosekdev001.github.io/fiszka/wedkarstwo/). Od wersji 2.21.0 oryginał zawiera 28 działów, 112 zagadnień i 224 pytania.

1. Wybierz **Krok po kroku**. Sprawdź, gdzie zdawać egzamin, jakie dokumenty przygotować i jak uzyskać zezwolenie na wybraną wodę.
2. W **Wymiarach i okresach ochronnych** wybierz miętusa i wpisz 28 cm. Porównaj wyniki dla Odry od ujścia Warty do granicy z wodami morskimi oraz pozostałych wód. Porównanie sprawdza jedynie krajowy próg długości.
3. Przećwicz rozpoznawanie 16 gatunków i rozwiąż zadania z fikcyjnymi zezwoleniami. Przy odpowiedzi ustnej uzasadnij decyzję o miejscu, metodzie i postępowaniu z rybą.
4. Wybierz **Test próbny**. W oryginalnym kursie losuje 25 pytań, w tym 4 obrazkowe z atlasu. Po zakończeniu przejrzyj omówienia i powtórz błędy.

Test ma charakter szkoleniowy. Formę i warunki zaliczenia potwierdź u komisji. Przed połowem sprawdź [przepisy](ZRODLA.md), bieżące zakazy i swoje zezwolenie. Własne edycje zachowują zapisany materiał i mogą mieć inny zakres.

## Myślistwo · egzamin na uprawnienia podstawowe

[Otwórz kurs](https://kloosekdev001.github.io/fiszka/myslistwo/). Od wersji 2.22.0 oryginał zawiera 30 działów, 120 zagadnień i 240 pytań. Ilustracje 16 gatunków pomagają w nauce rozpoznawania zwierząt.

1. Wybierz **Krok po kroku** i poznaj formalności, przebieg egzaminu oraz zasady oceny. Przejdź do pięciu działów o bezpieczeństwie i rozwiąż krótkie quizy tematyczne.
2. W **Kalendarzu okresów polowań** porównaj np. jelenia szlachetnego i daniela w drugim roku życia. Sprawdź wyjątki dla danego województwa. Tabela podaje daty bazowe, bez automatycznych korekt o dni wolne i przepisy lokalne.
3. Wybierz **Egzamin ustny** i odpowiedz na trzy pytania przed odkryciem omówień. Przyznaj sobie od 0 do 5 punktów za każdą odpowiedź. Próg to 9/15. Samoocena nie wymaga mikrofonu i dotyczy bieżącego zestawu.
4. **Test próbny** losuje 100 pytań. W trybie quizu wynik sprawdzany jest osobno dla pierwszych 30 pytań o bezpieczeństwo (minimum 24) i kolejnych 70 (minimum 56). Użyj powtórki błędów, aby wrócić do trudniejszych zagadnień. Dla mieszanego trybu z fiszkami i powtórek częściowych nie wylicza się progów egzaminu.

Test zawiera pytania autorskie z informacją zwrotną. Można uczyć się bez limitu czasu. Na egzaminie pisemnym czas nie przekracza 120 minut. Wymagane szkolenie i sprawdzian praktyczny odbywają się poza aplikacją. Zobacz [akty prawne i źródła](ZRODLA.md).

Prywatnie edytowany kurs zachowuje wcześniejszy materiał. Pełny test jest dostępny, jeśli edycja zawiera co najmniej 30 pytań z pięciu działów bezpieczeństwa i 70 z pozostałych działów.

## Patent strzelecki · przygotowanie do teorii PZSS

[Otwórz kurs](https://kloosekdev001.github.io/fiszka/patent/). Od wersji 2.23.0 w kategorii **Hobby** znajdziesz 30 działów, 120 opracowań i 240 autorskich pytań z uzasadnieniami. Materiał jest po polsku.

1. W bazie wiedzy zacznij od zasad egzaminu i formalności. Wybierz lekcję, żeby przejść do jej pytań. Po sprawdzeniu odpowiedzi w zwykłym quizie możesz rozwinąć powiązaną lekcję.
2. Wybierz **Ćwicz wybrany obszar** lub **Pułapki i zagadki**. Drugi tryb losuje 12 ze 120 zadań. W zagadce „Czy 9/10 wystarczy?” zmieniaj pozycje błędów i obserwuj wynik.
3. **Test próbny** obejmuje po dwa pytania z każdego z pięciu obszarów. Pierwsze cztery dotyczą ustawy, przepisów wykonawczych oraz bezpieczeństwa. Trzeba odpowiedzieć poprawnie na wszystkie cztery i zdobyć łącznie przynajmniej 9/10.
4. Od uruchomienia testu masz 20 minut, także po wyjściu z ekranu. Zatwierdzenie lub pominięcie przechodzi do następnego pytania. Po upływie czasu niezatwierdzone odpowiedzi liczą się jako błędne. Po zakończeniu sprawdź każdy obszar, rozwiń odpowiedzi i powtórz błędy bez limitu czasu.

To autorski trening. Pytania mają cztery warianty odpowiedzi. Szkolenie, klubowy egzamin próbny i praktykę odbywasz poza aplikacją. Przed egzaminem sprawdź [przepisy i komunikaty organizatora](ZRODLA.md).

## Strzelectwo sportowe · odpowiedzialność i nauczanie

Wersja 2.31.0 dodaje dwa kursy w kategorii **Hobby**. Można je otworzyć również z panelu [Patent strzelecki](https://kloosekdev001.github.io/fiszka/patent/). Kolejność służy uporządkowaniu nauki i nie oznacza formalnej ścieżki uzyskiwania uprawnień.

1. [Prowadzący strzelanie](https://kloosekdev001.github.io/fiszka/prowadzacy/) · [plik do importu](https://kloosekdev001.github.io/fiszka/prowadzacy/kurs.json). Od ustalenia odpowiedzialności i kontroli obiektu przez odprawę, STOP, warunki wznowienia i pomoc w zdarzeniach po przekazanie dyżuru. Zaplanuj przyjęcie ośmiu uczestników i dwóch gości. Wyjaśnij, dlaczego zgodna liczba osób po przerwie nie zawsze oznacza powrót wszystkich.
2. [Instruktor strzelectwa](https://kloosekdev001.github.io/fiszka/instruktor/) · [plik do importu](https://kloosekdev001.github.io/fiszka/instruktor/kurs.json). Od ustalenia wymagań i celów lekcji przez pracę z różnymi grupami, ochronę dzieci, ocenę i informację zwrotną po przykładowy konspekt na 45 minut i warsztat dziesięciominutowy. Przeanalizuj wynik siedmiu punktów na osiem, gdy uczeń w krytycznej sytuacji potrzebował podpowiedzi.

Każdy kurs zawiera 20 działów, 80 lekcji i 160 pytań z uzasadnieniami. Pierwsze pytanie do lekcji sprawdza pojęcie, drugie zastosowanie. W treningu sytuacyjnym aplikacja losuje po jednym przypadku z każdego dostępnego działu. Dostępne są również fiszki, wyszukiwarka, quiz działowy i pełny. Tymczasowe listy kontrolne i dodatkowe ćwiczenia należą do kursów wbudowanych. Pliki JSON zawierają lekcje i pytania.

To autorski materiał teoretyczny dotyczący organizacji, bezpieczeństwa i metodyki. Nie stanowi oficjalnej bazy egzaminacyjnej, nie nadaje uprawnień i nie zastępuje wymaganego szkolenia praktycznego. [Kontekst i dalsza lektura](ZRODLA.md#prowadzący-strzelanie-i-instruktor-strzelectwa).

## Pielęgniarstwo i opieka nad pacjentem

[Otwórz kurs](https://kloosekdev001.github.io/fiszka/pielegniarstwo/) lub [pobierz wersję do importu](https://kloosekdev001.github.io/fiszka/pielegniarstwo/kurs.json). Od wydania 2.30.0 w kategorii **Nauka**. Kurs po polsku zawiera 20 działów, 80 lekcji i 160 pytań jednokrotnego wyboru z uzasadnieniami. Dotyczy dorosłych w domu i na oddziale.

| Działy | Czego się nauczysz |
| --- | --- |
| 1–4 | Prawa pacjenta, plan opieki, dokumentacja, SBAR i ochrona przed zakażeniami |
| 5–8 | Pomiary, ocena bólu, pogorszenie stanu, higiena i mobilizacja |
| 9–12 | Odciążanie skóry, obserwacja ran, bezpieczne karmienie, bilans płynów i wydalanie |
| 13–16 | Bezpieczeństwo leków, obserwacja sprzętu, cukrzyca i opieka okołooperacyjna |
| 17–20 | Majaczenie, powrót do sprawności po udarze, opieka paliatywna i wypis |

Wbudowany kurs zawiera dodatkowe ćwiczenia. Przekaż w 30 sekund informację o pacjentce po operacji biodra, zaznacz najważniejsze elementy i porównaj swoją wypowiedź z przykładem. W ćwiczeniu z bilansem płynów przelicz fikcyjne objętości i sprawdź, czego nie pokazuje sam wynik. Lista i wartości ćwiczeń są tymczasowe. Nie wprowadzaj danych pacjentów.

Wybierz fiszki, quiz z jednego działu, trening sytuacyjny po jednym pytaniu z każdego działu lub pełny quiz. Plik JSON służy do importu lekcji i pytań. Do nauki we wbudowanym kursie nie trzeba pobierać go osobno.

To materiał teoretyczny. Nie nadaje uprawnień, nie zastępuje zajęć klinicznych pod nadzorem ani porady medycznej. [Materiały do dalszej nauki](ZRODLA.md#pielęgniarstwo-i-opieka-nad-pacjentem). Postępowanie w nagłych zdarzeniach można powtórzyć w [kursie pierwszej pomocy](https://kloosekdev001.github.io/fiszka/pomoc/).

## Przysposobienie obronne

[Otwórz kurs](https://kloosekdev001.github.io/fiszka/po/) lub [pobierz plik JSON do importu](https://kloosekdev001.github.io/fiszka/po/kurs.json). Od wersji 2.29.0 kurs jest dostępny w kategorii **Nauka**. Obejmuje 16 działów, 64 lekcje i 128 pytań z wyjaśnieniami. Każda lekcja łączy zasadę z zastosowaniem w konkretnej sytuacji. Materiał jest po polsku.

1. Zacznij od alarmów i rozmowy z operatorem 112. Przećwicz opis miejsca bez wykonywania połączenia.
2. Przejdź do ćwiczenia w domu i szkole. Zaznaczenia na liście są tymczasowe. Kalkulator pomaga oszacować podstawowy zapas wody na trzy doby.
3. Porównaj decyzje o ewakuacji i schronieniu w różnych zagrożeniach. Wróć do wybranej lekcji przez wyszukiwarkę lub listę działów.
4. Wybierz fiszki, quiz z jednego działu, trening sytuacyjny z 16 zadaniami lub pełny quiz. Po sprawdzeniu odpowiedzi przeczytaj uzasadnienie.

Plik JSON zawiera lekcje i pytania. Dodatkowe ćwiczenia, lista i kalkulator są częścią wbudowanego kursu. Kopia do importu nie jest potrzebna do korzystania z niego. [Zakres historyczny i materiały do dalszej nauki](ZRODLA.md#przysposobienie-obronne).

## Konie · zdrowie, praca i hodowla

[Otwórz kurs o koniach](https://kloosekdev001.github.io/fiszka/konie/) lub [pobierz wersję do importu](https://kloosekdev001.github.io/fiszka/konie/kurs.json). Od wydania 2.28.0 kurs jest dostępny w kategorii **Hobby**. Plik JSON służy do tworzenia oddzielnej, własnej kopii. Wbudowany kurs działa bez importu.

**16 działów, 64 lekcje i 128 pytań.** Każda lekcja zawiera dwa powiązane pytania z uzasadnieniem. Po zapoznaniu się z materiałem wybierz quiz, fiszki albo trening **Decyzje opiekuna**, który losuje po jednym przypadku z każdego działu. Wyszukiwarka przyjmuje również hasła bez polskich znaków, np. „zrebie”.

- W pierwszych pięciu działach przećwiczysz obchód stajni, rozpoznawanie alarmujących objawów, przygotowanie do rozmowy z lekarzem i ochronę stada.
- Działy 6–10 obejmują żywienie, kondycję, pielęgnację, szczepienia i kontrolę pasożytów.
- Działy 11–13 omawiają konie wierzchowe, pociągowe, obciążenie wozu, powrót do pracy, upał i transport.
- Działy 14–16 prowadzą od planowania hodowli przez ciążę i poród po odsadzenie.

W panelu **Praktyka w stajni** znajdziesz cztery listy kontrolne, numeryczne ćwiczenie z suchej masy siana i skrót objawów alarmowych. Zaznaczenia na listach są tymczasowe. Kurs nie stanowi dokumentacji medycznej. W nagłej sytuacji od razu zadzwoń do lekarza weterynarii. [Zakres i dalsza lektura](ZRODLA.md).

## Biologia dla klas 5–8

[Otwórz kurs](https://kloosekdev001.github.io/fiszka/biologia/). Od wersji 2.26.0 w kategorii **Nauka** znajdziesz 32 działy, 128 lekcji i 256 pytań. Po każdym dziale z teorią są cztery rozwiązane przykłady. Każda klasa ma 16 takich przykładów. Cały kurs wzbogacono o 20 nowych schematów.

| Klasa | Przykładowe zadanie |
| --- | --- |
| 5 | Wybierz dwie doniczki, które pozwolą sprawdzić wpływ światła przy tej samej ilości wody. |
| 6 | Odczytaj z wykresu temperatury ciała, która linia opisuje jaszczurkę, a która wróbla. |
| 7 | Prześledź drogę krwinki z prawej komory przez płuca do lewego przedsionka. |
| 8 | Ułóż krzyżówkę Aa × Aa i porównaj prawdopodobieństwo genotypu Aa z prawdopodobieństwem wystąpienia cechy dominującej. |

Wybierz klasę i przykład w sekcji **Rozwiąż krok po kroku** lub przejdź do niego z bazy wiedzy przez **Rozwiąż z podpowiedziami**. Odpowiedz na pytanie pomocnicze. Po wyjaśnieniu wybierz **Pokaż wniosek i sprawdzenie**. Porównaj swoje rozumowanie z rozwiązaniem i przeczytaj wskazówkę o częstym błędzie. Dotknij ilustracji, aby ją powiększyć.

Pytanie pomocnicze nie jest punktowane. Przycisk **Ćwicz** otwiera dwa powiązane pytania w quizie. Po odpowiedzi można rozwinąć lekcję, a po zakończeniu sprawdzić listę działów do powtórki.

Własne edycje zachowują dotychczasowe materiały i pytania. Nadal można w nich przeglądać przykłady z kursu wbudowanego. Pełen zestaw powiązanych quizów jest dostępny w oryginalnym kursie. Eksport obejmuje tekstowe rozwiązania i schematy, a interaktywne kroki są częścią wbudowanego kursu Fiszki.


## Chemia dla klas 7 i 8

[Otwórz kurs](https://kloosekdev001.github.io/fiszka/chemia/). Od wersji 2.25.0 w kategorii **Nauka** znajdziesz 24 działy, 96 lekcji i 192 pytania. Po każdym dziale z teorią następują cztery przykłady z rozwiązaniami.

1. Wybierz klasę. W części **Rozwiąż krok po kroku** wybierz przykład. W klasie 7 możesz zacząć od pomiaru gęstości, a w klasie 8 od nazw kwasów.
2. Przeczytaj treść i pierwszy krok. Wybierz odpowiedź na pytanie pomocnicze. W razie pomyłki sprawdź uzasadnienie i spróbuj ponownie.
3. Wybierz **Pokaż wynik i sprawdzenie**. Porównaj swój tok rozumowania z rozwiązaniem i przeczytaj wskazówkę o częstym błędzie. Dotknij schematu, aby go powiększyć.
4. Przycisk **Ćwicz** otwiera dwa powiązane pytania. Po odpowiedzi rozwiń lekcję pod wyjaśnieniem. Po quizie możesz powtórzyć błędne odpowiedzi.

Pytanie pomocnicze w przykładzie nie jest punktowane. Wyniki quizów i fiszek są zapisywane jak dotychczas. Kurs zawiera autorskie przykłady do nauki szkolnej. Opisane pokazy chemiczne omawiaj z nauczycielem w pracowni.

Własna edycja chemii zachowuje dotychczasowe pytania i materiały. Przykłady z kursu wbudowanego możesz rozwiązywać również wtedy, gdy masz własną edycję. Pytania do przykładów są dostępne w pełnym kursie wbudowanym. Eksport kursu zawiera teksty rozwiązań i schematy. Interaktywny tryb krok po kroku działa we wbudowanym kursie Fiszki.


## Pierwsza pomoc w Polsce

[Otwórz kurs](https://kloosekdev001.github.io/fiszka/pomoc/). Od wersji 2.24.0 w kategorii **Nauka** znajdziesz 32 działy, 128 lekcji i 256 autorskich pytań z uzasadnieniami. Materiał jest po polsku.

1. **Podstawy** obejmują pierwszą minutę, RKO dorosłego, AED, zadławienie i krwotok.
2. **Dzieci i choroby** obejmują PBLS, zagrożenia u niemowląt oraz nagłe zachorowania u dzieci i dorosłych.
3. **Urazy** obejmują m.in. wstrząs, oparzenia, urazy kręgosłupa, tonięcie i zagrożenia środowiskowe.
4. **Teoria KPP** wprowadza w ocenę ABCDE, wywiad SAMPLE, przekazanie MIST, segregację wstępną oraz współpracę zespołu.

Wybierz etap, przeczytaj lekcję i sprawdź się w quizie lub na fiszkach. **12 sytuacji** losuje pytania o decyzje w wybranym zakresie. **Scenariusze krok po kroku** prowadzą przez trzy kolejne decyzje w każdym z czterech zdarzeń. **Test KPP** korzysta ze wszystkich etapów i pokazuje próg 27/30. Zawiera autorskie pytania z wyjaśnieniami. Oryginalny bank egzaminacyjny publikuje CEM.

Etapy są propozycją kolejności nauki. Fiszka nie wystawia certyfikatów i nie zastępuje zajęć z instruktorem ani formalnego kursu i egzaminu KPP. Szczegóły w [wykazie źródeł](ZRODLA.md). W nagłym zagrożeniu w Polsce dzwoń pod 112 lub 999 i postępuj zgodnie z poleceniami dyspozytora.


## Eksport wszystkich kursów

1. W Fiszce 2.17.0 lub nowszej wybierz **☰ → Kursy i kopia zapasowa → Eksport wszystkich kursów**.
2. Jeśli przenosisz naukę na inne urządzenie, możesz zaznaczyć **Dołącz wyniki i rozpoczętą naukę**. Domyślnie te dane pozostają na urządzeniu.
3. Wybierz **Przygotuj jedną paczkę**, a następnie **Pobierz plik** lub **Udostępnij**, jeśli przeglądarka obsługuje wysyłanie plików.

Paczka zawiera wszystkie kursy wbudowane i własne wraz z prywatnymi zmianami, kategoriami, pytaniami, odpowiedziami i obrazkami. Zawiera też ukryte materiały do nauki. Pełną paczkę zachowaj do prywatnego użytku. Znajomym wyślij link do wbudowanego kursu. Limit wynosi 64 MB.

Na drugim urządzeniu otwórz **Kursy i kopia zapasowa → Import kursu, paczki lub kopii → Wybierz plik**. Sprawdź podgląd i wybierz **Wczytaj paczkę**. Fiszka pomija identyczne kursy i zachowuje aktualne oryginały wbudowane. Jeśli masz dwie różne prywatne wersje tego samego kursu wbudowanego, możesz zdecydować, czy zastąpić lokalną wersję.

## Zmiana przeglądarki

Wybierz **☰ → Otwórz w innej przeglądarce**. Na iPhonie i iPadzie możesz spróbować otworzyć Fiszkę w Safari lub Chrome, a na Androidzie w Chrome. Skrót jest też dostępny w instrukcji instalacji i przy problemach z uruchomieniem rozpoznawania mowy. Fiszka nie zmienia domyślnej przeglądarki urządzenia.

Bezpośrednie otwarcie zależy od systemu, zainstalowanych aplikacji i zgody przeglądarki. Jeśli skrót nie zadziała, wybierz **Kopiuj adres**, uruchom wybraną przeglądarkę i wklej adres w pasku u góry lub na dole ekranu. Przy pierwszym otwarciu w nowej przeglądarce potrzebne jest połączenie z internetem.

Zaznacz **Pytaj przy uruchamianiu Fiszki**, jeśli chcesz widzieć wybór przy kolejnych uruchomieniach biblioteki w tej przeglądarce. Wyłączysz go w tym samym oknie. Przycisk **Zostań tutaj** zamyka okno bez przechodzenia do innej aplikacji.

Link prowadzi do publicznej biblioteki lub do instrukcji instalacji. Własne kursy i wyniki są zapisane lokalnie. Aby je przenieść, w dotychczasowej przeglądarce wybierz **☰ → Kursy i kopia zapasowa → Utwórz kopię**. W nowej przeglądarce otwórz tę samą sekcję i zaimportuj plik kopii.

## Organizacja biblioteki

Filtr kategorii działa zarówno dla całej biblioteki, jak i dla ulubionych. Wybierz folder z plusem, żeby dodać kategorię, zmienić jej nazwę lub ją usunąć. Wybierz nazwę kategorii na karcie kursu, aby przenieść go do innej grupy. Usunięcie kategorii zachowuje kursy i ich postępy. Pełna kopia zapasowa obejmuje kategorie i przypisania.

## Nauka głosowa

Wybierz ikonę mikrofonu przy kursie angielskim, hiszpańskim lub włoskim. W trybie **Powtórz** przeczytaj zwrot na głos. Jeśli na urządzeniu jest odpowiedni głos, możesz go najpierw odsłuchać. W trybie **Przetłumacz** zobaczysz polski tekst. Odpowiedz w języku kursu na jeden z trzech sposobów.

- **Pisanie** — stuknij pole „Wpisz lub podyktuj odpowiedź”, wpisz tekst i wybierz **Sprawdź** lub naciśnij Enter. Działa również bez internetu.
- **Dyktowanie z klawiatury** — stuknij to samo pole, wybierz na klawiaturze język kursu, a następnie stuknij mikrofon klawiatury. Przejrzyj tekst i wybierz **Sprawdź**. Na iPhonie dyktowanie można włączyć w Ustawienia → Ogólne → Klawiatura → Włącz dyktowanie. Dostępność, język i przetwarzanie dyktowania zależą od systemu oraz klawiatury.
- **Rozpoznawanie w przeglądarce** — stuknij przycisk **Mów** na karcie. Jeśli przeglądarka nie odpowiada, możesz od razu przejść do pola tekstowego. Stuknięcie pola kończy nasłuchiwanie w przeglądarce.

Fiszka sprawdza tekst na urządzeniu. W historii i kopii zapasowej zachowuje wynik bez treści wpisanej odpowiedzi. Jeśli karta zawiera kilka wariantów, wystarczy jeden z nich. Liczy się zgodność tekstu z odpowiedzią z kursu. Inne poprawne tłumaczenia mogą wymagać dodania do karty. Wynik nie mierzy jakości akcentu.

We własnym kursie wybierz **Język fiszek i ćwiczeń głosowych**. Wpisz po polsku pytanie, a w poprawnej odpowiedzi podaj tłumaczenie. Jeśli zaczynasz od zwrotu obcojęzycznego, powtórz go w polu wymowy i podaj polskie znaczenie jako odpowiedź.

**Menu → Mowa i wymowa** pozwala dobrać głos i wariant języka, ustawić tempo, włączyć automatyczny odczyt oraz przetestować lektora i mikrofon. Urządzenie decyduje, jakie głosy udostępnia. Akcent wskazuje język rozpoznawania i preferowany wariant lektora. Przy ręcznym wyborze lektora usłyszysz wybrany głos. Ustawienia są zapisywane lokalnie na urządzeniu.

W ustawieniach **Mowa i wymowa** możesz wykonać trzy niezależne testy.

1. Wybierz **Sprawdź dźwięk**. Jeśli przeglądarka udostępniła mikrofon i czeka na dodatkowe stuknięcie, wybierz **Uruchom pomiar**. Gdy pojawi się pasek, mów przez kilka sekund. Pomiar odbywa się na urządzeniu, zatrzymuje się po pięciu sekundach i nie zapisuje dźwięku. Po 15 sekundach oczekiwania na dostęp Fiszka kończy próbę. Brak odpowiedzi nie przesądza o odmowie.
2. Wybierz **Mów** i wypowiedz wyświetlony przykład w języku kursu. Zrób pauzę lub wybierz **Zakończ**. Przycisk **Anuluj** przerywa próbę bez wyniku. Jeśli przeglądarka nie potwierdzi uruchomienia rozpoznawania, po 12 sekundach zobaczysz komunikat nad przyciskiem.
3. W sekcji **Dyktowanie z klawiatury** stuknij pole tekstowe, wybierz język kursu na klawiaturze i stuknij jej mikrofon. Podyktuj wyświetlony przykład. Fiszka porówna tekst z przykładem bez zapisywania go. Możesz również wpisać tekst ręcznie. Ten test działa niezależnie od rozpoznawania mowy przez stronę.

Jeśli na iPhonie przeglądarki nie ma na liście aplikacji z dostępem do mikrofonu, sprawdź uprawnienia dla samej witryny. Otwórz Fiszkę w Safari i wybierz **menu strony → … → Ustawienia witryny → Mikrofon**, jeśli ta opcja jest dostępna. Wybierz **Pytaj** i ponów pierwszy test. Działający pomiar dźwięku nie gwarantuje, że przeglądarka udostępnia rozpoznawanie słów. Gdy drugi test się nie powiedzie, wybierz **Użyj klawiatury**.

Fiszka korzysta z Web Speech API przeglądarki. Nie potrzebujesz konta, płatnej usługi ani klucza API. Opcja **Tylko lokalne głosy lektora** ogranicza syntezę mowy do głosów oznaczonych przez przeglądarkę jako lokalne. Głos sieciowy może przekazać odczytywany tekst dostawcy. Rozpoznawanie mowy jest osobną funkcją. Wymaga uprawnień, a przeglądarka może wysyłać dźwięk do swojego dostawcy. Fiszka nie przechowuje nagrań ani transkrypcji. Zapisywane są postępy i wyniki. Gdy przeglądarka nie obsługuje rozpoznawania lub brakuje połączenia, możesz nadal uczyć się na fiszkach i w quizach.

## Kierunek nauki na fiszkach

Wybierz kierunek na pasku obok ikon fiszek i quizu. Zmiana działa od bieżącej karty. Odwrócona karta pokazuje najpierw wszystkie poprawne odpowiedzi, a po odkryciu pytanie i ewentualny obrazek. Przy odpowiedzi takiej jak „tak” lub „nie” łatwiej uczyć się od strony pytania. W układzie okresowym możesz też wybrać na początku parę nazwa–symbol lub nazwa–liczba atomowa w obu kierunkach.

W kursach językowych kierunek określają kody języków. Na przykład PL → IT oznacza, że widzisz polski tekst i przypominasz sobie włoski odpowiednik. W kursach „Angielski od podstaw”, „Hiszpański od podstaw” i „Włoski od podstaw” opcja **Luki** pozwala przećwiczyć jedną formę w zdaniu. Otwórz **Plan nauki**, aby zobaczyć sześć etapów od rodzaju i liczby po czasy. Każdy dział obejmuje sześć ćwiczeń.

## Słownictwo angielskie i hiszpańskie

W kategorii **Języki obce** znajdziesz po 100 zestawów każdego języka. Zestawy 1–12 obejmują codzienne tematy, m.in. rodzinę, podróże i zakupy. Kolejne zestawy zawierają słowa uporządkowane w przybliżeniu od częstszych do rzadszych. Wybierz 5, 10 lub 20 kart i kierunek PL → EN, EN → PL, PL → ES lub ES → PL. Wyszukiwarka obejmuje wszystkie zestawy otwartego kursu. [Jak dobrano słowa i na jakiej licencji je udostępniono](ZRODLA.md#słownictwo-angielskie-i-hiszpańskie).

## Zgłaszanie problemu

Wybierz **☰ → Historia błędów**. Otwórz wpis i skopiuj raport lub pobierz plik TXT. Do zgłoszenia dopisz, co zostało zrobione tuż przed błędem oraz jaki był oczekiwany wynik. Przed wysłaniem zrzutu ekranu sprawdź, co widać w tle.

Historia obejmuje do 20 ostatnich awarii na urządzeniu. Fiszka nie wysyła jej automatycznie. Przy zablokowanym zapisie pobierz raport przed zamknięciem strony.
