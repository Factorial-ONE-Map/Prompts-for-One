/* ONE en casos reales · textos en pl. */
window.PC = {
 "ui": {
  "nav": "Przypadki z praktyki",
  "title": "Co potrafi ONE – w praktyce",
  "sub": "Przykłady działania ONE z prawdziwych wdrożeń u klientów i dem przygotowanych przez zespół. Każda karta zawiera kontekst, wideo oraz – jeśli jest dostępny – prompt do wykorzystania w Twoich demach.",
  "live": "Dostępne",
  "lCase": "Przypadek",
  "lHow": "Jak to działa",
  "lWhy": "Dlaczego to działa",
  "lAsked": "Czego oczekiwał klient",
  "lWow": "Efekt wow",
  "lWho": "Dla kogo",
  "lResult": "Rezultat",
  "lPain": "Problem",
  "lDoes": "Co robi",
  "lCredits": "Kredyty",
  "copy": "Kopiuj prompt",
  "copied": "Skopiowano",
  "soon": "Wideo wkrótce",
  "soonSub": "Nagranie tego przypadku pojawi się tutaj.",
  "previewCap": "Widok przygotowany przez ONE, z przykładowymi danymi i po niemiecku, jak w oryginalnym przypadku. Najedź kursorem na paski, aby zobaczyć nazwę zmiany i lokalizację.",
  "one": "1 przypadek",
  "many": "Przypadki: {n}",
  "watch": "Obejrzyj wideo",
  "opensIn": "Otwiera się w {src}, na Twoim koncie Factorial.",
  "fromMin": "Od minuty {t}."
 },
 "areas": {
  "it": "IT",
  "mgr": "Managerowie",
  "everyone": "Wszyscy",
  "finance": "Finanse",
  "exec": "Zarząd",
  "hr": "HR",
  "hrit": "HR + IT",
  "ops": "Operacje"
 },
 "items": {
  "cash-flow": {
   "title": "Prognoza przepływów pieniężnych, która aktualizuje się sama",
   "context": "Daj działowi finansów wgląd w przyszłą sytuację gotówkową, zbudowany na podstawie płatności i wpływów, które firma już obsługuje w Factorial.",
   "steps": [
    "Połącz rachunki bankowe przez open banking w Treasury i zaplanuj standardowe płatności: faktury od dostawców, zwroty wydatków, zaliczki na wynagrodzenie i listę płac.",
    "Poproś ONE o prognozę przepływów pieniężnych na najbliższe tygodnie.",
    "Pokaż ją jako tabelę prognozy z wydatkami, wpływami i saldem końcowym dla każdej daty, zawsze aktualną."
   ],
   "wow": "Arkusz gotówkowy prowadzony ręcznie zamienia się w prognozę generowaną bezpośrednio z systemu, z którego firma już korzysta.",
   "who": "CFO, kierownicy finansowi i kontrolerzy. Procesy sprzedaży prowadzone przez dział finansów, w których trzeba pokazać wartość w całym obszarze finansów, a nie moduł po module. Firmy, które realizują płatności w Factorial, ale prognozują gotówkę w Excelu.",
   "promptLabel": "Pełny prompt (po angielsku)",
   "promptMeta": "ONE odpowiada w języku klienta.",
   "mods": [
    "ONE",
    "Treasury",
    "Analytics"
   ],
   "prompt": "Create a cashflow forecast dashboard using the available balances of bank accounts connected to Treasury as the opening balance. Show the balance synchronization date.\n\nInclude outstanding cash movements:\n- Purchase invoices to pay.\n- Employee expense reimbursements.\n- Salary advances to individual employees.\n- Payroll payments to individual employees.\n- If available, ONLY issued sales invoices with an outstanding balance as cash inflows, using their due dates and remaining amounts to collect. Exclude drafts, quotations, pro forma invoices, cancelled invoices and fully collected invoices.\n\nUse the scheduled payment date for outflows. If unavailable, use the due date and clearly label this assumption. Start the forecast today and extend it to the latest known payment or collection date.\n\nCreate:\n1. A step-line chart showing the opening balance and projected balance after the movements on each date. Outflows decrease the balance; inflows increase it. Movements on the same date may produce one combined change in the chart. Never sum running balances.\n2. A detailed table with ONE ROW PER INDIVIDUAL MOVEMENT, even when several movements share the same date. Include: calculation order, forecast date, original due date, description/reference, supplier/customer/employee when available, currency, opening balance before the movement, movement type, one amount column, signed net cashflow, and closing balance after the movement.\n\nUse ONE movement-type column, not separate amount columns for invoices, expenses, advances or payroll. Each row represents exactly one purchase invoice payment, expense reimbursement, salary advance, individual payroll payment or issued sales invoice collection.\n\nAmounts are positive in the amount column. Net cashflow is negative for outflows and positive for inflows. Closing balance equals opening balance plus net cashflow.\n\nAvoid double-counting invoices, expenses or payroll already represented by payment requests, batches or transfers. Exclude settled amounts and account for partial payments. Do not invent missing amounts, dates, beneficiaries or bank-account relationships. Keep currencies separate unless an explicit conversion is available.\n\nKeep undated movements outside the dated forecast and report them separately. Flag overdue movements and disclose any assumed forecast date. Do not treat overdue sales invoices as guaranteed collections today. Distinguish expected movements from confirmed SEPA executions. Do not invent execution times or an actual processing order for movements sharing a date.\n\nIf a source is unavailable or returns no matching records, explain the coverage limitation without creating placeholder movements or treating missing payroll as zero. Highlight projected negative balances and clearly state all assumptions."
  },
  "dashboard-direzione": {
   "title": "Panel zarządczy dla CEO i CFO",
   "context": "Panel dla zarządu lub rady nadzorczej. Obejmuje rekrutację, rotację, absencję, plan zatrudnienia i alokację kosztów oraz wskazuje kwestie, które kierownictwo powinno omówić.",
   "why": [
    "Zaczyna od celów ROI, a nie od funkcji.",
    "Oddziela oczekiwane korzyści od zmierzonych wyników.",
    "Pokazuje projekcję wynagrodzeń na 2027 rok z zatrudnieniami proporcjonalnymi do miesiąca rozpoczęcia pracy.",
    "Sygnalizuje brakujące dane zamiast je ukrywać, co buduje zaufanie osób z finansów."
   ],
   "wow": "Panel na spotkanie zarządu, zbudowany na podstawie jednego polecenia i uczciwie pokazujący, których danych brakuje.",
   "who": "Dema z CEO i CFO, zwłaszcza gdy trzeba rozmawiać o ROI i budżecie.",
   "promptLabel": "Pełny prompt (po angielsku)",
   "promptMeta": "Zastąp [Client], cele ROI, procent podwyżki i zakresy dat zgodnie z potrzebami klienta. Prompt prosi o tytuły i opisy po angielsku; aby otrzymać panel po polsku, zamień w nim „English” na „Polish”.",
   "mods": [
    "ONE",
    "Analytics"
   ],
   "prompt": "Create an executive dashboard for [Client], with all titles and explanations in English. Put ROI objectives first: acquisition integration, client qualification requirements, cost optimization, and manager autonomy. Distinguish expected benefits from measured results.\n\nInclude 2027 salary projections using both the individual salary baseline and the plan summary baseline, displaying any discrepancy separately. Apply a 3% increase to existing salaries from January 1, 2027, and prorate planned hires by their starting month, without applying an additional increase to new salaries.\n\nShow KPI cards, stacked cost-driver bars, hiring costs by position, monthly projected spending, a hiring calendar, and an executive summary table. Add January–October 2026 headcount, FTE, hires, departures, and monthly turnover, plus available absence and clocked-versus-planned hours data.\n\nClearly flag pending hiring approvals, missing data, population differences, potential replacement double counting, and unverified employer contributions, bonuses, budgets, savings, and group scope. Never treat unknown values as zero or attendance as productivity.\n\nShow month-by-month absenteeism and turnover progression for January–October 2026, using separate line charts and a monthly detail table.\n\nTurnover: departures ÷ average starting and ending headcount × 100. Show hires, departures, the denominator, and monthly changes in percentage points.\n\nAbsenteeism: approved absenteeism hours ÷ planned hours for the same employee-days × 100. Distinguish absenteeism from total time off, explicitly explaining excluded leave categories.\n\nShow each month's underlying counts/hours, population coverage, and missing data. Display unavailable months as gaps—not zero—and do not connect lines across missing months.\n\nCompare independently calculated rates with reported rates and flag discrepancies. Do not average monthly percentages into a period rate.\n\nKeep attendance separate from productivity, preserve both salary projections and existing warnings, and keep all titles and explanations in English."
  },
  "assenze-malattia": {
   "title": "Monitorowanie zwolnień lekarskich",
   "context": "Zautomatyzuj śledzenie zwolnień lekarskich, progów i cyklicznych raportów.",
   "steps": [
    "Skonfiguruj typy nieobecności chorobowych, progi i odbiorców.",
    "Poproś ONE o podsumowanie zatwierdzonych zwolnień lekarskich i pogrupowanie osób według czasu trwania.",
    "Time Off pobiera zatwierdzone nieobecności i oblicza liczbę dni oraz przypadków.",
    "Analytics i Routines pokazują wynik w tabeli lub panelu, który odświeża się automatycznie."
   ],
   "wow": "Ręczne notatki zamieniają się w zawsze aktualny widok nieobecności.",
   "who": "Administratorzy HR i zespoły People Ops na zaawansowanym etapie oceny rozwiązania. Odpowiada na zastrzeżenie „złożone zasady dotyczące zwolnień lekarskich śledzimy ręcznie”. Branże o złożonej strukturze zatrudnienia.",
   "mods": [
    "ONE",
    "Time Off",
    "Analytics",
    "Routines"
   ]
  },
  "rettifiche-contatori": {
   "title": "Korekty sald urlopowych bezpośrednio z paska płacowego",
   "context": "Korekty sald urlopowych wykonywano dotąd ręcznie lub przy użyciu szablonu w Excelu. Teraz ONE wylicza je na podstawie ostatniego paska płacowego każdego pracownika.",
   "steps": [
    "Prześlij paski płacowe do dedykowanej sekcji Dokumenty.",
    "Poproś ONE o odczytanie ostatniego paska płacowego każdego pracownika i wprowadzenie korekt.",
    "ONE uwzględnia specyfikę przypadku: okres rozliczeniowy, przeliczanie godzin na dni i inne szczegóły.",
    "Salda w Factorial pokazują te same wartości co ostatni pasek płacowy."
   ],
   "wow": "W kilku krokach salda zgadzają się z ostatnim paskiem płacowym, bez szablonu i ręcznych korekt.",
   "who": "Zespoły HR i płac, które uzgadniają salda urlopów i nieobecności z paskiem płacowym, zwłaszcza podczas migracji do Factorial lub po zamknięciu miesiąca.",
   "promptLabel": "Prompt (po angielsku)",
   "promptMeta": "Krótkie sformułowanie. Dostosuj okres i grupę pracowników do potrzeb klienta. ONE odpowiada w języku klienta.",
   "mods": [
    "ONE",
    "Urlopy i nieobecności",
    "Dokumenty"
   ],
   "prompt": "Read the latest payslip of each employee and adjust the time off balances so that the balances in Factorial match those on the payslip."
  },
  "documenti-disciplinari": {
   "title": "Dokumenty dyscyplinarne w kilka sekund",
   "context": "Utwórz w jednej chwili dowolny dokument dotyczący kary porządkowej, gotowy do podpisu przez pracownika.",
   "steps": [
    "Poproś ONE o wystawienie pisemnego upomnienia wskazanemu pracownikowi za niestawienie się w pracy o wyznaczonej godzinie.",
    "Dokument jest gotowy do wysłania pracownikowi do podpisu."
   ],
   "wow": "Nie trzeba przygotowywać osobnych dokumentów dla każdego pracownika ani zbierać podpisów na papierze, co oszczędza cały ten czas.",
   "who": "Liderzy HR i zespoły People Ops, które obsługują upomnienia i kary przy użyciu szablonów i papierowych podpisów.",
   "mods": [
    "ONE",
    "Tworzenie dokumentów"
   ]
  },
  "onboarding-routine": {
   "title": "Onboarding nowych pracowników w każdy poniedziałek, automatycznie",
   "context": "Cotygodniowa Routine wyszukuje nowych pracowników rozpoczynających pracę w następnym tygodniu, uruchamia ich onboarding i przydziela każdemu laptop z magazynu IT.",
   "steps": [
    "Przygotuj nadchodzących nowych pracowników, szablon procesu onboardingu i laptopy na stanie.",
    "Poproś ONE: „W każdy poniedziałek o 9:00 przygotuj nowych pracowników na przyszły tydzień: uruchom ich onboarding i przydziel każdemu laptop z magazynu”. ONE sprawdza, czy może to zrobić, pokazuje podgląd, a Ty potwierdzasz jeden raz.",
    "Proces onboardingu każdego nowego pracownika się rozpoczyna, a pierwsze zadania już czekają. ONE informuje, kogo przygotował, i wysyła to samo podsumowanie e-mailem.",
    "W IT Inventory każdy nowy pracownik ma przypisany laptop, gotowy na pierwszy dzień."
   ],
   "wow": "Routine nie tylko raportuje. W każdy poniedziałek samodzielnie uruchamia onboarding i przydziela laptopy.",
   "who": "Zespoły People Ops i managerowie IT w firmach, które zatrudniają co tydzień. Odpowiada na problem „onboarding utyka między HR a IT, a pierwszy dzień zaczyna się od czekania”. Scale-upy, firmy technologiczne, handel detaliczny i hotelarstwo ze stałym zatrudnianiem.",
   "mods": [
    "ONE",
    "Routines",
    "Onboarding",
    "IT Inventory"
   ]
  },
  "turni-artifact": {
   "title": "Widok zmian pogrupowany według podzespołów",
   "context": "Klient chciał widzieć przydziały zmian na pierwszy rzut oka, w widoku, którego Shift Planning nie oferuje. Widok został zbudowany na żywo z ONE jako artefakt.",
   "asked": [
    "Wszyscy pracownicy zespołu, łącznie z podzespołami, pogrupowani według podzespołów.",
    "Każdy podzespół ma własny kolor.",
    "Tygodniowe przydziały są przedstawione jako paski. Kolejne dni z tą samą zmianą tworzą jeden pasek z godziną rozpoczęcia i zakończenia.",
    "Kompaktowo: jeden tydzień, wszystkie podzespoły na jednej stronie."
   ],
   "wow": "Widok, którego nie ma w produkcie, utworzony na żywo podczas rozmowy z klientem.",
   "who": "Firmy z zespołami podzielonymi na podzespoły i tygodniowym grafikiem zmian, na przykład w handlu detalicznym i sprzedaży.",
   "note": "To rozwiązanie obejściowe. Kompaktowy widok Shift Planning filtruje według zespołu i podzespołu, ale nie grupuje pracowników według podzespołów w odrębnych kolorach. Artefakt wypełnia tę lukę.",
   "promptLabel": "Pierwszy prompt (po angielsku)",
   "promptMeta": "Po pierwszym prompcie ONE zadaje pytanie doprecyzowujące. Cały przypadek wymaga kilku kroków. ONE odpowiada w języku klienta.",
   "mods": [
    "ONE",
    "Shift Management",
    "Artifacts"
   ],
   "prompt": "Build me an overview of all employees in the Retail and Sales team, including all sub-teams, sorted by sub-team. Mark each sub-team in its own color. I also want to see the weekly overview of assignments as bars. Consecutive days with the same shift can be drawn as one bar spanning several days, with start and end time."
  },
  "offsite": {
   "title": "Zaplanuj wyjazd zespołu jednym promptem",
   "context": "ONE sprawdza zarejestrowane urlopy zespołu, mieści się w budżecie, wyszukuje w internecie hotele i restauracje i dostarcza gotowy plan w formacie PDF – wszystko w Factorial i w ramach uprawnień osoby, która o to prosi.",
   "why": [
    "Kontekst firmy: odczytuje rzeczywiste urlopy zespołu, czego ogólne AI nie potrafi.",
    "Internet i dane wewnętrzne razem: aktualne informacje o hotelach i restauracjach połączone z danymi z Factorial.",
    "Gotowa praca, a nie odpowiedź na czacie: PDF, który możesz od razu wysłać zespołowi.",
    "Połączenie z innymi produktami: kolacja i podróż są rozliczane przez Expenses."
   ],
   "who": "Managerowie oraz zespoły Office i People. To złożone zadanie: wymaga planu Plus lub Max.",
   "promptLabel": "Pełny prompt (po angielsku)",
   "promptMeta": "Dostosuj miejsce, zespół, daty i budżet do potrzeb klienta. ONE odpowiada w języku klienta.",
   "mods": [
    "ONE",
    "Time Off",
    "Expenses",
    "Web"
   ],
   "prompt": "Plan a Q4 2026 offsite in Girona for the Managers team. Check recorded time off and recommend the best weekday dates for a maximum of 2 nights.\n\nWe have a hotel-only budget of €400 per attendee; dinner, travel, and activities will be handled through expenses separately. Assume single rooms unless the hotel rate requires shared rooms, and flag any budget risk.\n\nCreate a polished PDF with:\n1. Three hotel options suitable for a seven-person work offsite, including meeting-space suitability, location, and quote requirements\n2. One high-quality, current photo for each hotel, sourced from the hotel's official website where available, with the hotel name clearly labeled\n3. One recommended restaurant for a group dinner, including group-menu and dietary considerations\n4. Recommended dates plus two alternatives\n5. A practical planning checklist\n\nPrioritize central Girona, easy arrival logistics, cancellation flexibility, and clear visuals."
  },
  "creare-training": {
   "title": "Utwórz szkolenie od zera",
   "context": "ONE tworzy kompletne szkolenie, ze strukturą i treścią, gotowe do przypisania zespołowi.",
   "who": "HR, L&D i osoby odpowiedzialne za szkolenia. To złożone zadanie: wymaga planu Plus lub Max.",
   "promptLabel": "Prompt (po angielsku)",
   "promptMeta": "Zmień temat i czas trwania zgodnie z potrzebami klienta. ONE odpowiada w języku klienta.",
   "mods": [
    "ONE",
    "LMS"
   ],
   "prompt": "Create a 30-minute onboarding training on our expense policy for new hires."
  },
  "creare-ticket": {
   "title": "Otwórz zgłoszenie w rozmowie z ONE",
   "context": "Pracownik opisuje problem własnymi słowami, a ONE tworzy zgłoszenie. Z agentem Ticket resolver zgłoszenie może nawet rozwiązać się samo.",
   "who": "Każdy pracownik.",
   "promptLabel": "Prompt (po angielsku)",
   "promptMeta": "Przykład prośby pracownika. ONE odpowiada w języku klienta.",
   "mods": [
    "ONE",
    "Tickets"
   ],
   "prompt": "I need access to Power BI, open a ticket to IT."
  },
  "creare-analisi": {
   "title": "Utwórz analizę na podstawie danych firmy",
   "context": "Zadaj pytanie o dane firmy i otrzymaj wykres lub panel. Możesz go zapisać i zmieniać daty, kiedy chcesz, bez zużywania limitu.",
   "who": "Managerowie, HR, finanse i kierownictwo.",
   "promptLabel": "Prompt (po angielsku)",
   "promptMeta": "Zmień wskaźnik i okres zgodnie z potrzebami klienta. ONE odpowiada w języku klienta.",
   "mods": [
    "ONE",
    "Analytics",
    "Time Tracking"
   ],
   "prompt": "Show me overtime hours by team for the last 3 months."
  },
  "creare-pdf": {
   "title": "Utwórz PDF lub obraz",
   "context": "Obrazy, dokumenty, prezentacje i pliki PDF, od zera lub na szablonach firmy.",
   "who": "Wszyscy.",
   "promptLabel": "Prompt (po angielsku)",
   "promptMeta": "Przykład: PDF ze wszystkimi politykami firmy. ONE odpowiada w języku klienta.",
   "mods": [
    "ONE",
    "Dokumenty"
   ],
   "prompt": "Create a PDF of all the policies I have in my company."
  },
  "creare-routine": {
   "title": "Routine, która co tydzień wysyła raport",
   "context": "Ustawiasz prompt raz, a ONE wykonuje go codziennie lub co tydzień: wysyła raporty i alerty, a także może podejmować działania.",
   "who": "Managerowie.",
   "note": "Routine korzysta z osobistego limitu osoby, która ją utworzyła, a nie z firmowej puli kredytów, i zużywa go przy każdym uruchomieniu.",
   "promptLabel": "Prompt (po angielsku)",
   "promptMeta": "Przykład: brakujące rejestracje czasu pracy zespołu z poprzedniego tygodnia. ONE odpowiada w języku klienta.",
   "mods": [
    "ONE",
    "Routines",
    "Time Tracking"
   ],
   "prompt": "Every Monday at 9:00, send me last week's missed clock-ins for my team."
  },
  "domanda-web": {
   "title": "Pytanie do internetu połączone z danymi firmy",
   "context": "Aktualne informacje z internetu z podanymi źródłami, w razie potrzeby połączone z własnymi danymi firmy.",
   "who": "Wszyscy.",
   "promptLabel": "Prompt (po angielsku)",
   "promptMeta": "Przykład: prognoza pogody dla Barcelony i planowana obecność zespołu w biurze. ONE odpowiada w języku klienta.",
   "mods": [
    "ONE",
    "Web",
    "Time Off"
   ],
   "prompt": "Check Barcelona's forecast for the next seven days and compare it with my team's planned office attendance. Recommend the best day for a terrace lunch, prioritizing pleasant, dry weather and the day when the most team members are not off. Include the forecast and expected attendance for your recommended work day."
  },
  "creare-spesa": {
   "title": "Utwórz wydatek na podstawie paragonu",
   "context": "Prześlij paragon, a ONE utworzy wydatek za Ciebie, bez wypełniania formularzy.",
   "who": "Pracownicy, którzy podróżują lub ponoszą wydatki.",
   "promptLabel": "Prompt (po angielsku)",
   "promptMeta": "Załącz do prośby zdjęcie lub plik paragonu. ONE odpowiada w języku klienta.",
   "mods": [
    "ONE",
    "Expenses"
   ],
   "prompt": "Here's my taxi receipt from yesterday's client visit, create the expense."
  },
  "pay-gap": {
   "title": "Luka płacowa ze względu na płeć według stanowiska",
   "context": "ONE analizuje lukę płacową według stanowiska i stażu na podstawie danych o wynagrodzeniach i pokazuje, gdzie koncentrują się różnice.",
   "steps": [
    "Poproś ONE o analizę luki płacowej w firmie.",
    "ONE pokazuje ogólną lukę, a następnie lukę według stanowiska.",
    "Poproś o pogłębioną analizę porównującą to samo stanowisko, poziom, wymiar czasu pracy i staż.",
    "ONE wskazuje rozbieżności płacowe, które wymagają bliższego przyjrzenia się."
   ],
   "wow": "Widzisz, gdzie koncentrują się różnice, zamiast poprzestawać na średniej.",
   "who": "HR i kierownictwo.",
   "promptLabel": "Prompt (po angielsku)",
   "promptMeta": "Drugi prompt to prośba o pogłębioną analizę. ONE odpowiada w języku klienta.",
   "mods": [
    "ONE",
    "Analytics",
    "Compensation"
   ],
   "prompt": "Please analyze the pay gap in my company.\n\nThen run an in-depth analysis comparing the same positions and levels, working hours and seniority."
  },
  "ag-ats-chiamate": {
   "title": "ATS: rozmowy wstępne prowadzone przez AI",
   "pain": "Niski odsetek skutecznych kontaktów i godziny rekruterów poświęcane na pierwsze rozmowy.",
   "does": "Dzwoni do kandydatów, przeprowadza wstępną selekcję i sprawdza ich znajomość języków, w wielu językach.",
   "credits": "20 kredytów za rozmowę",
   "mods": [
    "ATS"
   ]
  },
  "ag-ats-colloqui": {
   "title": "ATS: notatki i transkrypcje rozmów kwalifikacyjnych",
   "pain": "Notatki giną po rozmowach kwalifikacyjnych.",
   "does": "Zapisuje notatki i transkrypcje rozmów kwalifikacyjnych bezpośrednio w ATS.",
   "mods": [
    "ATS"
   ]
  },
  "ag-ticket": {
   "title": "Ticket resolver: zgłoszenia rozwiązują się same",
   "pain": "Powtarzalne prośby do IT i HR.",
   "does": "Analizuje prośbę, sprawdza inwentarz i realizuje plan jednym kliknięciem.",
   "credits": "10 kredytów",
   "mods": [
    "Tickets"
   ]
  },
  "ag-spese": {
   "title": "Agent polityki wydatków: każdy wydatek sprawdzony",
   "pain": "Dział finansów ręcznie sprawdza każdy paragon.",
   "does": "Sprawdza każdy wydatek pod kątem polityki zapisanej w języku naturalnym, przed zatwierdzeniem.",
   "credits": "2 kredyty",
   "mods": [
    "Expenses"
   ]
  },
  "ag-timbrature": {
   "title": "Brakujące rejestracje czasu pracy: wykryte i obsłużone",
   "pain": "Brakujące rejestracje czasu pracy wychodzą na jaw dopiero przy liście płac.",
   "does": "Wykrywa i rozwiązuje niezgodności zgodnie z polityką, na przykład automatycznie zatwierdzając nadgodziny poniżej 30 minut.",
   "mods": [
    "Time Tracking"
   ]
  },
  "ag-turni": {
   "title": "Zastępstwa na zmianach: kontakt z dostępnymi pracownikami",
   "pain": "Wolne zmiany są obsadzane ręcznie, przez telefon.",
   "does": "Dzwoni do dostępnych pracowników zgodnie z zasadami firmy.",
   "credits": "50 kredytów",
   "mods": [
    "Shift Management"
   ]
  }
 }
};
