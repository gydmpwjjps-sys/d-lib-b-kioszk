/* Concierge: szobával kapcsolatos kérések – választék és szövegek 7 nyelven.
   A választék MINTA, amíg a szálloda meg nem adja a véglegest. Új tétel: egy sor a "tetelek" listába, szövege mind a 7 nyelven.
   fajta: "db" = darabszámmal, "egy" = egy választható, "tobb" = több is bejelölhető */
window.KERES = {
nyelvek:["hu","en","de","pl","sk","ro","uk"],
kategoriak:[
 {id:"minibar",ikon:"minibar",fajta:"db",max:6,
  nev:["Minibár-bekészítés","Minibar refill","Minibar-Auffüllung","Uzupełnienie minibaru","Doplnenie minibaru","Completare minibar","Поповнення мінібару"],
  leiras:["Italok és rágcsálnivaló a szobájába","Drinks and snacks for your room","Getränke und Snacks für Ihr Zimmer","Napoje i przekąski do pokoju","Nápoje a pochutiny do izby","Băuturi și gustări în cameră","Напої та закуски до номера"],
  tetelek:[
   ["Szénsavas ásványvíz","Sparkling water","Mineralwasser mit Kohlensäure","Woda gazowana","Sýtená minerálka","Apă minerală carbogazoasă","Вода газована"],
   ["Szénsavmentes ásványvíz","Still water","Stilles Wasser","Woda niegazowana","Nesýtená voda","Apă plată","Вода негазована"],
   ["Üdítőital","Soft drink","Erfrischungsgetränk","Napój bezalkoholowy","Nealkoholický nápoj","Băutură răcoritoare","Безалкогольний напій"],
   ["Gyümölcslé","Fruit juice","Fruchtsaft","Sok owocowy","Ovocný džús","Suc de fructe","Фруктовий сік"],
   ["Sör","Beer","Bier","Piwo","Pivo","Bere","Пиво"],
   ["Csokoládé","Chocolate","Schokolade","Czekolada","Čokoláda","Ciocolată","Шоколад"],
   ["Sós rágcsálnivaló","Salty snack","Salzgebäck","Słona przekąska","Slaná pochutina","Gustare sărată","Солона закуска"]]},
 {id:"parna",ikon:"parna",fajta:"db",max:4,
  nev:["Párnamenü","Pillow menu","Kissenmenü","Menu poduszek","Ponuka vankúšov","Meniu de perne","Меню подушок"],
  leiras:["Válassza ki a kényelmes párnát","Choose the pillow that suits you","Wählen Sie Ihr Lieblingskissen","Wybierz wygodną poduszkę","Vyberte si pohodlný vankúš","Alegeți perna potrivită","Оберіть зручну подушку"],
  tetelek:[
   ["Puha párna","Soft pillow","Weiches Kissen","Miękka poduszka","Mäkký vankúš","Pernă moale","М'яка подушка"],
   ["Kemény párna","Firm pillow","Festes Kissen","Twarda poduszka","Tvrdý vankúš","Pernă tare","Тверда подушка"],
   ["Memóriahabos párna","Memory foam pillow","Memory-Schaum-Kissen","Poduszka z pianki memory","Vankúš z pamäťovej peny","Pernă din spumă cu memorie","Подушка з піни з пам'яттю"],
   ["Antiallergén párna","Hypoallergenic pillow","Antiallergisches Kissen","Poduszka antyalergiczna","Antialergický vankúš","Pernă antialergică","Гіпоалергенна подушка"],
   ["Alacsony párna","Low pillow","Flaches Kissen","Niska poduszka","Nízky vankúš","Pernă joasă","Низька подушка"]]},
 {id:"takaritas",ikon:"takaritas",fajta:"egy",
  nev:["Takarítás kérése","Room cleaning","Zimmerreinigung","Sprzątanie pokoju","Upratanie izby","Curățenie în cameră","Прибирання номера"],
  leiras:["Mikor takaríthatunk?","When may we clean?","Wann dürfen wir reinigen?","Kiedy możemy posprzątać?","Kedy môžeme upratať?","Când putem face curățenie?","Коли можна прибрати?"],
  tetelek:[
   ["Amint lehetséges","As soon as possible","So bald wie möglich","Jak najszybciej","Čo najskôr","Cât mai curând","Якнайшвидше"],
   ["Délelőtt","In the morning","Am Vormittag","Przed południem","Dopoludnia","Dimineața","У першій половині дня"],
   ["Délután","In the afternoon","Am Nachmittag","Po południu","Popoludní","După-amiaza","У другій половині дня"],
   ["Csak törölközőcsere","Fresh towels only","Nur Handtuchwechsel","Tylko wymiana ręczników","Len výmena uterákov","Doar schimbarea prosoapelor","Лише заміна рушників"],
   ["Ma ne takarítsanak","No cleaning today","Heute keine Reinigung","Dziś bez sprzątania","Dnes neupratovať","Fără curățenie astăzi","Сьогодні не прибирати"]]},
 {id:"muszaki",ikon:"muszaki",fajta:"tobb",
  nev:["Műszaki hiba bejelentése","Report a technical problem","Technische Störung melden","Zgłoszenie usterki","Nahlásenie poruchy","Sesizare defecțiune","Повідомити про несправність"],
  leiras:["Mivel van gond a szobában?","What is not working in your room?","Was funktioniert im Zimmer nicht?","Co nie działa w pokoju?","Čo v izbe nefunguje?","Ce nu funcționează în cameră?","Що не працює в номері?"],
  tetelek:[
   ["Fűtés vagy klíma","Heating or air conditioning","Heizung oder Klimaanlage","Ogrzewanie lub klimatyzacja","Kúrenie alebo klimatizácia","Încălzire sau aer condiționat","Опалення або кондиціонер"],
   ["Víz, zuhany, WC","Water, shower, toilet","Wasser, Dusche, WC","Woda, prysznic, WC","Voda, sprcha, WC","Apă, duș, WC","Вода, душ, туалет"],
   ["Világítás, áram","Lighting, power","Licht, Strom","Światło, prąd","Svetlo, elektrina","Lumină, curent","Світло, електрика"],
   ["Televízió","Television","Fernseher","Telewizor","Televízor","Televizor","Телевізор"],
   ["Wi-Fi","Wi-Fi","WLAN","Wi-Fi","Wi-Fi","Wi-Fi","Wi-Fi"],
   ["Ajtó, zár, szobakártya","Door, lock, key card","Tür, Schloss, Zimmerkarte","Drzwi, zamek, karta","Dvere, zámok, karta","Ușă, încuietoare, cartelă","Двері, замок, картка"]]},
 {id:"egyeb",ikon:"csengo",fajta:"tobb",
  nev:["Egyéb kérés","Other request","Sonstiger Wunsch","Inna prośba","Iná požiadavka","Altă cerere","Інше прохання"],
  leiras:["Törölköző, takaró vagy bármi más","Towels, a blanket or anything else","Handtücher, Decke oder etwas anderes","Ręczniki, koc lub coś innego","Uteráky, deka alebo čokoľvek iné","Prosoape, pătură sau altceva","Рушники, ковдра чи щось інше"],
  tetelek:[
   ["Extra törölköző","Extra towels","Zusätzliche Handtücher","Dodatkowe ręczniki","Uteráky navyše","Prosoape suplimentare","Додаткові рушники"],
   ["Extra takaró","Extra blanket","Zusätzliche Decke","Dodatkowy koc","Deka navyše","Pătură suplimentară","Додаткова ковдра"],
   ["Babaágy","Baby cot","Babybett","Łóżeczko dziecięce","Detská postieľka","Pătuț pentru copii","Дитяче ліжечко"],
   ["Tisztálkodószerek","Toiletries","Pflegeprodukte","Kosmetyki łazienkowe","Toaletné potreby","Produse de toaletă","Засоби гігієни"]]}
],
szoveg:{
 q_gomb:["Kérés a szobájához","Requests for your room","Wünsche für Ihr Zimmer","Prośby do pokoju","Požiadavky k izbe","Cereri pentru cameră","Прохання до номера"],
 q_mi:["Miben segíthetünk?","How can we help?","Wie können wir helfen?","W czym możemy pomóc?","Ako vám pomôžeme?","Cu ce vă putem ajuta?","Чим можемо допомогти?"],
 q_l1:["Kérés","Request","Wunsch","Prośba","Požiadavka","Cerere","Прохання"],
 q_l2:["Részletek","Details","Details","Szczegóły","Podrobnosti","Detalii","Деталі"],
 q_l3:["Szoba","Room","Zimmer","Pokój","Izba","Camera","Номер"],
 q_l4:["Ellenőrzés","Check","Prüfen","Sprawdzenie","Kontrola","Verificare","Перевірка"],
 q_szoba:["Melyik szobába kéri?","Which room is it for?","Für welches Zimmer?","Do którego pokoju?","Do ktorej izby?","Pentru ce cameră?","До якого номера?"],
 q_nev:["Vezetéknév, amelyre a szoba szól","Surname on the booking","Nachname der Buchung","Nazwisko z rezerwacji","Priezvisko z rezervácie","Numele din rezervare","Прізвище з бронювання"],
 q_adat:["Az adatait a képernyőről a küldés vagy a kilépés után azonnal töröljük.","Your details are cleared from the screen as soon as you send or exit.","Ihre Angaben werden nach dem Senden oder Verlassen sofort vom Bildschirm gelöscht.","Dane znikają z ekranu od razu po wysłaniu lub wyjściu.","Vaše údaje sa z obrazovky vymažú hneď po odoslaní alebo odchode.","Datele dispar de pe ecran imediat după trimitere sau ieșire.","Ваші дані зникають з екрана одразу після надсилання або виходу."],
 q_jo:["Minden rendben?","Is everything correct?","Ist alles richtig?","Czy wszystko się zgadza?","Je všetko v poriadku?","Este totul corect?","Усе правильно?"],
 q_kuld:["Küldés (próba)","Send (test)","Senden (Test)","Wyślij (test)","Odoslať (skúška)","Trimite (test)","Надіслати (тест)"],
 q_minta:["Minta","Sample","Muster","Wzór","Vzor","Exemplu","Зразок"],
 q_proba:["Próbaváltozat: a választék minta, a kéréseket még nem továbbítjuk.","Test version: the choices are samples and requests are not forwarded yet.","Testversion: Die Auswahl ist ein Muster, Wünsche werden noch nicht weitergeleitet.","Wersja testowa: wybór jest przykładowy, prośby nie są jeszcze przekazywane.","Skúšobná verzia: ponuka je vzorová, požiadavky sa ešte neodosielajú.","Versiune de test: opțiunile sunt exemple, iar cererile nu sunt încă transmise.","Тестова версія: вибір наведено як зразок, прохання ще не передаються."],
 q_nem:["A kérését nem továbbítottuk","Your request was not sent","Ihr Wunsch wurde nicht weitergeleitet","Prośba nie została przekazana","Požiadavka nebola odoslaná","Cererea nu a fost transmisă","Ваше прохання не передано"],
 q_recepcio:["Ez még próbaváltozat. Kérjük, forduljon a recepcióhoz, vagy hívja ezt a számot: {p}","This is still a test version. Please ask at reception or call {p}","Dies ist noch eine Testversion. Bitte wenden Sie sich an die Rezeption oder rufen Sie an: {p}","To jeszcze wersja testowa. Prosimy zgłosić się do recepcji lub zadzwonić: {p}","Toto je ešte skúšobná verzia. Obráťte sa, prosím, na recepciu alebo volajte: {p}","Aceasta este încă o versiune de test. Vă rugăm să vă adresați recepției sau să sunați la {p}","Це ще тестова версія. Зверніться, будь ласка, на рецепцію або зателефонуйте: {p}"],
 c_ut:["Így jut oda a lobbyból","How to get there from the lobby","So kommen Sie von der Lobby dorthin","Jak dojść z lobby","Ako sa tam dostanete z lobby","Cum ajungeți din lobby","Як дійти з лобі"]
}};
