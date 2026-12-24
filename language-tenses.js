const makeTense = (id, name, short, summary, use, affirmative, negative, question, signals, example, exercises) => ({
  id, name, short, summary,
  theory: { use, affirmative, negative, question, signals, example },
  exercises
});

const makeExercise = (level, instruction, prompt, answers, tip) => ({
  level, instruction, prompt, answers, tip
});

const SPANISH_TENSES = [
  makeTense('present-indicative', 'Presente de indicativo', 'Czas teraźniejszy', 'Najczęstszy czas do rutyny, faktów i stanów.',
    'Opisuje czynności regularne, fakty, stany oraz sytuacje zachodzące teraz.',
    'Podmiot + czasownik w odmianie presente: hablo, comes, vive.',
    'no + odmieniony czasownik: no hablo.',
    'Odmiana czasownika + podmiot? Hablas tú?',
    'cada día, siempre, ahora, normalmente, a menudo',
    'Yo vivo en Madrid. / No vivo en Barcelona. / ¿Vives tú en Madrid?',
    [
      makeExercise('A1', 'Uzupełnij formę czasu teraźniejszego.', 'Yo ___ (hablar) español.', ['hablo'], 'Do hablar dodaj końcówkę -o dla yo.'),
      makeExercise('A1', 'Przetłumacz zdanie na hiszpański.', 'Ona mieszka w Madrycie.', ['Ella vive en Madrid.'], 'Ella + vive.'),
      makeExercise('A2', 'Utwórz przeczenie.', 'Tú comes pan. → Tú ___ pan.', ['no comes'], 'No stawiamy przed czasownikiem.'),
      makeExercise('B1', 'Ułóż pytanie.', 'dónde / vivir / ustedes?', ['¿Dónde viven ustedes?'], 'W pytaniu użyj inwersji i właściwej końcówki dla ustedes.')
    ]),
  makeTense('preterite', 'Pretérito indefinido', 'Przeszły prosty', 'Zakończone zdarzenia w określonym momencie.',
    'Opisuje zakończone czynności i wydarzenia, często z konkretną datą.',
    'Podmiot + forma pretérito: fui, comí, vivió.',
    'no + forma pretérito.',
    '¿ + odmieniony czasownik + podmiot?',
    'ayer, anoche, el año pasado, hace dos días',
    'Ayer compré un libro. / No compré nada. / ¿Compraste algo?',
    [
      makeExercise('A2', 'Uzupełnij zdanie.', 'Ayer ___ (comprar) un regalo.', ['compré'], 'Dla yo czasownik comprar ma końcówkę -é.'),
      makeExercise('A2', 'Przetłumacz zdanie.', 'Wczoraj odwiedziłem babcię.', ['Ayer visité a mi abuela.'], 'Visitar w pretérito dla yo: visité.'),
      makeExercise('B1', 'Utwórz przeczenie.', 'Ella fue al cine. → Ella ___ al cine.', ['no fue'], 'No stawiamy przed czasownikiem.'),
      makeExercise('B1', 'Ułóż pytanie.', 'tú / hacer / qué / ayer?', ['¿Qué hiciste tú ayer?'], 'Hacer ma nieregularną formę hice, hiciste.')
    ]),
  makeTense('imperfect', 'Pretérito imperfecto', 'Przeszły niedokonany', 'Rutyny, opisy i tło wydarzeń w przeszłości.',
    'Opisuje powtarzające się czynności, stan oraz tło w przeszłości.',
    'Podmiot + forma imperfecto: hablaba, comía, vivía.',
    'no + forma imperfecto.',
    '¿ + forma imperfecto + podmiot?',
    'cuando era niño, siempre, todos los días, mientras',
    'Cuando era niño, jugaba mucho. / No jugaba ayer.',
    [
      makeExercise('A2', 'Uzupełnij formę imperfecto.', 'Cuando era niño, ___ (jugar) mucho.', ['jugaba'], 'Jugar w imperfecto dla yo: jugaba.'),
      makeExercise('A2', 'Przetłumacz zdanie.', 'Kiedy byliśmy dziećmi, mieszkaliśmy nad morzem.', ['Cuando éramos niños, vivíamos junto al mar.'], 'Ser i vivir mają regularne formy imperfecto.'),
      makeExercise('B1', 'Uzupełnij tło wydarzenia.', 'Mientras ___ (llover), leímos.', ['llovía'], 'Dla trwającego tła użyj imperfecto.'),
      makeExercise('B1', 'Ułóż zdanie.', 'cada verano / nosotros / ir / a España', ['Cada verano nosotros íbamos a España.'], 'Ir ma nieregularną formę íbamos.')
    ]),
  makeTense('present-perfect', 'Pretérito perfecto', 'Teraźniejszy dokonany', 'Wydarzenia z niedawnej przeszłości i doświadczenia.',
    'Łączy przeszłość z teraźniejszością, szczególnie przy today, this week i ever.',
    'haber w presente + imiesłów: he hablado, has comido.',
    'no + haber + imiesłów.',
    '¿ + haber + podmiot + imiesłów?',
    'hoy, esta semana, ya, todavía, alguna vez',
    'Hoy he trabajado mucho. / No he terminado. / ¿Has estado allí?',
    [
      makeExercise('B1', 'Uzupełnij pretérito perfecto.', 'Hoy ___ (comer) paella.', ['he comido'], 'He + imiesłów comido.'),
      makeExercise('B1', 'Przetłumacz zdanie.', 'Nigdy nie byłem w Meksyku.', ['Nunca he estado en México.'], 'Estar ma imiesłów estado.'),
      makeExercise('B2', 'Utwórz pytanie.', 'tú / visitar / Sevilla?', ['¿Has visitado Sevilla?'], 'Po has użyj imiesłowu visitado.'),
      makeExercise('B2', 'Uzupełnij przeczenie.', 'Ella ___ (no / terminar) todavía.', ['no ha terminado'], 'No ha terminado — no stoi przed haber.')
    ]),
  makeTense('past-perfect', 'Pretérito pluscuamperfecto', 'Zaprzeszły', 'Czynność wcześniejsza niż inne wydarzenie w przeszłości.',
    'Pokazuje czynność zakończoną przed innym wydarzeniem w przeszłości.',
    'haber w imperfecto + imiesłów: había hablado.',
    'no + había + imiesłów.',
    '¿ + había + podmiot + imiesłów?',
    'antes de, ya, cuando, para cuando',
    'Cuando llegué, ella ya había salido.',
    [
      makeExercise('B1', 'Uzupełnij pluscuamperfecto.', 'Cuando llegué, ellos ya ___ (salir).', ['habían salido'], 'Habían + salido.'),
      makeExercise('B2', 'Przetłumacz zdanie.', 'Już skończyłem pracę, zanim on zadzwonił.', ['Ya había terminado el trabajo antes de que él llamara.'], 'Wcześniejsza czynność: había terminado.'),
      makeExercise('B2', 'Utwórz pytanie.', 'tú / leer / el libro / antes?', ['¿Habías leído el libro antes?'], 'Habías + leído.'),
      makeExercise('C1', 'Uzupełnij przeczenie.', 'Ella ___ (no / ver) la película antes.', ['no había visto'], 'No había visto — había + visto.')
    ]),
  makeTense('future', 'Futuro simple', 'Przyszły prosty', 'Przewidywania, decyzje i przyszłe fakty.',
    'Opisuje przewidywania, przyszłe fakty oraz decyzje.',
    'Bezokolicznik + końcówki: -é, -ás, -á, -emos, -éis, -án.',
    'no + futuro.',
    '¿ + futuro + podmiot?',
    'mañana, el próximo año, luego, probablemente',
    'Mañana viajaré. / No viajaré. / ¿Viajarás?',
    [
      makeExercise('A2', 'Uzupełnij futuro.', 'Mañana nosotros ___ (viajar) a Sevilla.', ['viajaremos'], 'Viajar + końcówka -emos.'),
      makeExercise('A2', 'Przetłumacz zdanie.', 'Jutro będzie padać.', ['Mañana lloverá.'], 'Llover ma formę lloverá.'),
      makeExercise('B1', 'Utwórz przeczenie.', 'Ella vendrá mañana. → Ella ___ mañana.', ['no vendrá'], 'No stawiamy przed przyszłą formą.'),
      makeExercise('B1', 'Ułóż pytanie.', 'tú / hacer / qué / mañana?', ['¿Qué harás tú mañana?'], 'Hacer ma nieregularną formę harás.')
    ]),
  makeTense('conditional', 'Condicional simple', 'Tryb warunkowy', 'Propozycje, prośby i hipotetyczne sytuacje.',
    'Wyraża hipotetyczne działania, uprzejme prośby i przewidywania z przeszłości.',
    'Bezokolicznik + końcówki: -ía, -ías, -ía, -íamos, -íais, -ían.',
    'no + condicional.',
    '¿ + condicional + podmiot?',
    'me gustaría, podría, debería, si...',
    'Me gustaría viajar. / No podría venir.',
    [
      makeExercise('B1', 'Uzupełnij condicional.', 'Yo ___ (viajar) a Perú.', ['viajaría'], 'Viajar + końcówka -ía.'),
      makeExercise('B1', 'Przetłumacz zdanie.', 'Chciałbym zamówić kawę.', ['Me gustaría pedir un café.'], 'Me gustaría + bezokolicznik.'),
      makeExercise('B2', 'Utwórz uprzejmą prośbę.', 'tú / ayudarme?', ['¿Podrías ayudarme?'], 'Podrías — uprzejma forma poder.'),
      makeExercise('B2', 'Uzupełnij zdanie warunkowe.', 'Si tuviera tiempo, ___ (leer) más.', ['leería'], 'Po si tuviera użyj condicional.')
    ]),
  makeTense('present-subjunctive', 'Presente de subjuntivo', 'Subjuntivo teraźniejsze', 'Życzenia, emocje, wątpliwości i polecenia.',
    'Po czasownikach emocji, życzenia, wątpliwości i po que.',
    'Podmiot + forma subjuntivo: hable, coma, viva.',
    'no + subjuntivo.',
    'que + podmiot + subjuntivo?',
    'quiero que, espero que, dudo que, es posible que',
    'Espero que vengas. / No creo que venga.',
    [
      makeExercise('B1', 'Uzupełnij subjuntivo.', 'Espero que tú ___ (venir) mañana.', ['vengas'], 'Venir w presente subjuntivo: vengas.'),
      makeExercise('B1', 'Przetłumacz zdanie.', 'Chcę, żeby ona pracowała tutaj.', ['Quiero que ella trabaje aquí.'], 'Po quiero que użyj subjuntivo.'),
      makeExercise('B2', 'Uzupełnij zdanie wątpliwości.', 'Dudo que él ___ (saber) la respuesta.', ['sepa'], 'Saber ma formę sepa.'),
      makeExercise('B2', 'Utwórz zdanie.', 'es posible que / nosotros / llegar / tarde', ['Es posible que nosotros lleguemos tarde.'], 'Llegar w subjuntivo dla nosotros: lleguemos.')
    ]),
  makeTense('imperfect-subjunctive', 'Pretérito imperfecto de subjuntivo', 'Subjuntivo przeszłe', 'Hipotezy i zależności z czasem przeszłym.',
    'Używane po czasownikach przeszłych, w hipotezach i po si.',
    'Podmiot + forma -ra lub -se: hablara, comiera.',
    'no + forma imperfecto subjuntivo.',
    'que + podmiot + forma -ra/-se?',
    'si, quería que, aunque, como si',
    'Si tuviera tiempo, viajaría. / Quería que vinieras.',
    [
      makeExercise('B2', 'Uzupełnij imperfecto subjuntivo.', 'Si yo ___ (tener) tiempo, viajaría.', ['tuviera'], 'Tener ma nieregularną formę tuviera.'),
      makeExercise('B2', 'Przetłumacz zdanie.', 'Chciałem, żebyś przyjechał.', ['Quería que vinieras.'], 'Venir w -ra: vinieras.'),
      makeExercise('C1', 'Uzupełnij zdanie.', 'Aunque él ___ (estar) cansado, trabajó.', ['estuviera'], 'Estar w subjuntivo: estuviera.'),
      makeExercise('C1', 'Ułóż zdanie.', 'como si / ella / saber / todo', ['Como si ella supiera todo.'], 'Saber w imperfecto subjuntivo: supiera.')
    ]),
  makeTense('imperative', 'Imperativo', 'Tryb rozkazujący', 'Polecenia, instrukcje i rady.',
    'Wyraża polecenia, instrukcje, rady oraz prośby.',
    'Forma rozkazująca: habla, come, vive.',
    'no + presente subjuntivo: no hables.',
    'Forma rozkazująca + zaimek: ¿Habla usted?',
    'ahora, por favor, primero, después',
    'Habla despacio. / No hables aquí.',
    [
      makeExercise('A2', 'Uzupełnij rozkaz.', '___ (hablar) más despacio.', ['Habla'], 'Dla tú forma rozkazująca habla.'),
      makeExercise('A2', 'Przetłumacz zdanie.', 'Nie otwieraj okna.', ['No abras la ventana.'], 'Przeczenie tworzymy przez no + subjuntivo.'),
      makeExercise('B1', 'Utwórz grzeczną prośbę.', 'usted / esperar / un momento', ['Espere un momento.'], 'Dla usted użyj formy espere.'),
      makeExercise('B1', 'Uzupełnij przeczenie.', '___ (no / comer) eso.', ['No comas'], 'No comas — przeczenie w imperativo.')
    ]),
  makeTense('gerund', 'Estar + gerundio', 'Czas ciągły', 'Czynności trwające teraz.',
    'Opisuje czynność odbywającą się w chwili mówienia.',
    'estar w presente + gerundio: estoy hablando.',
    'no + estar + gerundio.',
    'estar + podmiot + gerundio?',
    'ahora, en este momento, todavía',
    'Estoy estudiando ahora.',
    [
      makeExercise('A2', 'Uzupełnij estar + gerundio.', 'Ahora yo ___ (leer) un libro.', ['estoy leyendo'], 'Estoy + leyendo.'),
      makeExercise('A2', 'Przetłumacz zdanie.', 'Ona teraz gotuje obiad.', ['Ella está cocinando ahora.'], 'Está + cocinando.'),
      makeExercise('B1', 'Utwórz przeczenie.', 'Ellos están trabajando. → Ellos ___ trabajando.', ['no están'], 'No stawiamy przed están.'),
      makeExercise('B1', 'Ułóż pytanie.', 'tú / dormir / ahora?', ['¿Estás durmiendo tú ahora?'], 'Dormir ma gerundio durmiendo.')
    ]),
  makeTense('passive', 'Voz pasiva', 'Strona bierna', 'Kiedy ważniejszy jest wykonawca niż działanie.',
    'Podkreśla wynik czynności albo obiekt, a nie wykonawcę.',
    'ser + imiesłów + por: fue construido por...',
    'no + ser + imiesłów.',
    '¿ + ser + imiesłów + por?',
    'fue, será, ha sido, por',
    'El museo fue construido en 1900.',
    [
      makeExercise('B1', 'Uzupełnij stronę bierną.', 'La casa ___ (construir) en 1950.', ['fue construida'], 'Ser w pretérito + construida.'),
      makeExercise('B1', 'Przetłumacz zdanie.', 'Ten film został nakręcony w Hiszpanii.', ['Esta película fue rodada en España.'], 'Fue rodada — zgodność z película.'),
      makeExercise('B2', 'Utwórz pytanie.', 'el libro / escribir / por quién?', ['¿Por quién fue escrito el libro?'], 'Fue escrito + por.'),
      makeExercise('B2', 'Uzupełnij zdanie.', 'Las cartas ___ (enviar) ayer.', ['fueron enviadas'], 'Fueron + imiesłów w liczbie mnogiej.')
    ])
];

const FRENCH_TENSES = [
  makeTense('present', 'Présent', 'Czas teraźniejszy', 'Rutyna, fakty i sytuacje obecne.',
    'Opisuje czynności regularne, fakty i stan w chwili mówienia.',
    'Podmiot + czasownik w présent: je parle, tu finis.',
    'ne + czasownik + pas.',
    'Est-ce que + zdanie, lub inwersja.',
    'toujours, souvent, maintenant, chaque jour',
    'Je parle français. / Je ne parle pas allemand.',
    [
      makeExercise('A1', 'Uzupełnij présent.', 'Je ___ (parler) français.', ['parle'], 'Dla je od parler: parle.'),
      makeExercise('A1', 'Przetłumacz zdanie.', 'Ona mieszka w Paryżu.', ['Elle habite à Paris.'], 'Elle + habite.'),
      makeExercise('A2', 'Utwórz przeczenie.', 'Tu regardes la télé. → Tu ___ la télé.', ['ne regardes pas'], 'Negacja ma dwa elementy: ne ... pas.'),
      makeExercise('B1', 'Ułóż pytanie.', 'vous / aller / à Lyon?', ['Est-ce que vous allez à Lyon ?'], 'Est-ce que + zdanie.')
    ]),
  makeTense('passe-compose', 'Passé composé', 'Przeszły dokonany', 'Zakończone zdarzenia i doświadczenia.',
    'Opisuje zakończone zdarzenia, często z konkretnym momentem.',
    'avoir/être w présent + participe passé.',
    'ne + avoir/être + pas + participe passé.',
    'Est-ce que + avoir/être + podmiot + participe passé?',
    'hier, la semaine dernière, déjà, encore',
    'J’ai fini. / Je n’ai pas fini. / As-tu fini ?',
    [
      makeExercise('A2', 'Uzupełnij passé composé.', 'Hier, j’___ (finir) mon travail.', ['ai fini'], 'Avoir dla je: ai + fini.'),
      makeExercise('A2', 'Przetłumacz zdanie.', 'Wczoraj kupiliśmy chleb.', ['Hier, nous avons acheté du pain.'], 'Acheter ma participe passé acheté.'),
      makeExercise('B1', 'Utwórz przeczenie.', 'Elle est partie. → Elle ___ partie.', ['n’est pas'], 'Negacja otacza être.'),
      makeExercise('B1', 'Ułóż pytanie.', 'tu / aller / à Paris?', ['Est-ce que tu es allé à Paris ?'], 'Aller używa être.')
    ]),
  makeTense('imparfait', 'Imparfait', 'Przeszły niedokonany', 'Rutyny, opisy i tło w przeszłości.',
    'Opisuje trwające czynności, rutyny i opisy w przeszłości.',
    'Temat nous w présent + końcówki: -ais, -ais, -ait, -ions, -iez, -aient.',
    'ne + czasownik + pas.',
    'Est-ce que + zdanie w imparfait?',
    'quand, toujours, chaque semaine, pendant que',
    'Quand j’étais enfant, je jouais dehors.',
    [
      makeExercise('A2', 'Uzupełnij imparfait.', 'Quand j’étais enfant, je ___ (jouer) dehors.', ['jouais'], 'Dla je końcówka imparfait: -ais.'),
      makeExercise('A2', 'Przetłumacz zdanie.', 'Kiedy byliśmy dziećmi, mieszkaliśmy w Lyonie.', ['Quand nous étions enfants, nous habitions à Lyon.'], 'Être i habiter w imparfait.'),
      makeExercise('B1', 'Uzupełnij tło.', 'Pendant que je ___ (faire) la cuisine, elle lisait.', ['faisais'], 'Faire w imparfait dla je: faisais.'),
      makeExercise('B1', 'Ułóż zdanie.', 'chaque été / nous / aller / au bord de la mer', ['Chaque été nous allions au bord de la mer.'], 'Aller w imparfait dla nous: allions.')
    ]),
  makeTense('future', 'Futur simple', 'Przyszły prosty', 'Przewidywania i przyszłe fakty.',
    'Opisuje przyszłe fakty, przewidywania i ustalone decyzje.',
    'Bezokolicznik + końcówki: -ai, -as, -a, -ons, -ez, -ont.',
    'ne + futur + pas.',
    'Est-ce que + podmiot + futur?',
    'demain, bientôt, l’année prochaine',
    'Demain je partirai. / Je ne partirai pas.',
    [
      makeExercise('A2', 'Uzupełnij futur simple.', 'Demain nous ___ (partir) tôt.', ['partirons'], 'Partir + końcówka -ons.'),
      makeExercise('A2', 'Przetłumacz zdanie.', 'Jutro będę pracować w domu.', ['Demain je travaillerai à la maison.'], 'Travailler w futur: travaillerai.'),
      makeExercise('B1', 'Utwórz przeczenie.', 'Elle viendra demain. → Elle ___ demain.', ['ne viendra pas'], 'Negacja otacza czasownik.'),
      makeExercise('B1', 'Ułóż pytanie.', 'vous / faire / quoi / demain?', ['Est-ce que vous ferez quoi demain ?'], 'Faire ma nieregularną formę ferez.')
    ]),
  makeTense('conditionnel', 'Conditionnel présent', 'Tryb warunkowy', 'Prośby, propozycje i hipotezy.',
    'Wyraża uprzejme prośby, propozycje i hipotetyczne działania.',
    'Temat futur + końcówki imparfait: -ais, -ais, -ait, -ions, -iez, -aient.',
    'ne + conditionnel + pas.',
    'Est-ce que + podmiot + conditionnel?',
    'je voudrais, pourrais, devrait, si...',
    'Je voudrais un café. / Pourriez-vous m’aider ?',
    [
      makeExercise('B1', 'Uzupełnij conditionnel.', 'Je ___ (vouloir) un café.', ['voudrais'], 'Vouloir w conditionnel dla je: voudrais.'),
      makeExercise('B1', 'Przetłumacz zdanie.', 'Chciałbym zamówić stolik.', ['Je voudrais réserver une table.'], 'Je voudrais + bezokolicznik.'),
      makeExercise('B2', 'Utwórz uprzejmą prośbę.', 'vous / pouvoir / m’aider?', ['Pourriez-vous m’aider ?'], 'Pouvoir w conditionnel: pourriez.'),
      makeExercise('B2', 'Uzupełnij zdanie warunkowe.', 'Si j’avais le temps, je ___ (lire) plus.', ['lirais'], 'Po si j’avais użyj conditionnel.')
    ]),
  makeTense('subjonctif', 'Subjonctif présent', 'Subjonctif teraźniejsze', 'Życzenia, emocje i wątpliwości.',
    'Po wyrażeniach woli, emocji, wątpliwości i konieczności.',
    'Podmiot + forma subjonctif: que je parle, que tu viennes.',
    'ne + subjonctif + pas.',
    'que + podmiot + subjonctif?',
    'il faut que, je veux que, j’espère que',
    'Il faut que tu viennes.',
    [
      makeExercise('B1', 'Uzupełnij subjonctif.', 'Il faut que tu ___ (venir) demain.', ['viennes'], 'Venir w subjonctif dla tu: viennes.'),
      makeExercise('B1', 'Przetłumacz zdanie.', 'Chcę, żeby ona pracowała tutaj.', ['Je veux qu’elle travaille ici.'], 'Po je veux que użyj subjonctif.'),
      makeExercise('B2', 'Uzupełnij zdanie.', 'Je doute qu’il ___ (savoir) la réponse.', ['sache'], 'Savoir w subjonctif: sache.'),
      makeExercise('B2', 'Ułóż zdanie.', 'il est possible que / nous / arriver / tard', ['Il est possible que nous arrivions tard.'], 'Arriver w subjonctif dla nous: arrivions.')
    ]),
  makeTense('imperative', 'Impératif', 'Tryb rozkazujący', 'Polecenia, instrukcje i rady.',
    'Wyraża polecenia, instrukcje i rady.',
    'Forma tu/nous/vous: parle, parlons, parlez.',
    'ne + forma + pas.',
    'Forma rozkazująca + zaimek?',
    'maintenant, s’il vous plaît, d’abord',
    'Parle plus lentement. / Ne parle pas ici.',
    [
      makeExercise('A2', 'Uzupełnij rozkaz.', '___ (parler) plus lentement.', ['Parle'], 'Dla tu forma parle.'),
      makeExercise('A2', 'Przetłumacz zdanie.', 'Nie otwieraj okna.', ['N’ouvre pas la fenêtre.'], 'Przeczenie: ne + ouvre + pas.'),
      makeExercise('B1', 'Utwórz polecenie dla nous.', 'nous / attendre / ici', ['Attendons ici.'], 'Dla nous forma attendre: attendons.'),
      makeExercise('B1', 'Uzupełnij przeczenie.', '___ (ne / manger) pas ça.', ['Ne mange'], 'Ne mange pas ça.')
    ]),
  makeTense('plus-que-parfait', 'Plus-que-parfait', 'Zaprzeszły', 'Czynność wcześniejsza niż inne zdarzenie.',
    'Pokazuje czynność zakończoną przed innym wydarzeniem w przeszłości.',
    'avoir/être w imparfait + participe passé.',
    'ne + avoir/être + pas + participe passé.',
    'Est-ce que + avoir/être + podmiot + participe passé?',
    'avant, déjà, lorsque, quand',
    'Quand je suis arrivé, elle était déjà partie.',
    [
      makeExercise('B1', 'Uzupełnij plus-que-parfait.', 'Quand je suis arrivé, elle ___ (partir).', ['était partie'], 'Être w imparfait: était + partie.'),
      makeExercise('B2', 'Przetłumacz zdanie.', 'Już skończyłem pracę, zanim on zadzwonił.', ['J’avais déjà fini le travail avant qu’il appelle.'], 'J’avais fini — czynność wcześniejsza.'),
      makeExercise('B2', 'Utwórz pytanie.', 'tu / lire / le livre / avant?', ['Est-ce que tu avais lu le livre avant ?'], 'Avais lu — avoir w imparfait.'),
      makeExercise('C1', 'Uzupełnij przeczenie.', 'Ils ___ (ne / voir) pas ce film avant.', ['n’avaient pas vu'], 'N’avaient pas vu.')
    ]),
  makeTense('future-anterieur', 'Futur antérieur', 'Przyszły dokonany', 'Zakończenie przed przyszłym momentem.',
    'Opisuje czynność zakończoną przed innym wydarzeniem lub terminem w przyszłości.',
    'avoir/être w futur simple + participe passé.',
    'ne + avoir/être + pas + participe passé.',
    'Est-ce que + avoir/être + podmiot + participe passé?',
    'd’ici, avant, quand, lorsque',
    'Quand tu arriveras, j’aurai fini.',
    [
      makeExercise('B2', 'Uzupełnij futur antérieur.', 'Quand tu arriveras, je ___ (finir).', ['aurai fini'], 'Aurai + fini.'),
      makeExercise('B2', 'Przetłumacz zdanie.', 'Skończę pracę przed piątką.', ['J’aurai fini le travail avant vendredi.'], 'Aurai fini — czynność zakończona przed terminem.'),
      makeExercise('C1', 'Utwórz pytanie.', 'elle / partir / avant midi?', ['Est-ce qu’elle sera partie avant midi ?'], 'Être w futur: sera + partie.'),
      makeExercise('C1', 'Uzupełnij przeczenie.', 'Ils ___ (ne / arriver) pas avant huit heures.', ['ne seront pas arrivés'], 'Ne seront pas arrivés.')
    ]),
  makeTense('conditional-passe', 'Conditionnel passé', 'Warunkowy przeszły', 'Hipotezy i żale dotyczące przeszłości.',
    'Opisuje czynności, które mogłyby się wydarzyć, ale się nie wydarzyły.',
    'avoir/être w conditionnel présent + participe passé.',
    'ne + avoir/être + pas + participe passé.',
    'Est-ce que + avoir/être + podmiot + participe passé?',
    'si j’avais su, j’aurais..., sans toi',
    'Si j’avais su, je serais venu.',
    [
      makeExercise('B2', 'Uzupełnij conditionnel passé.', 'Si j’avais su, je ___ (venir).', ['serais venu'], 'Être w conditionnel: serais + venu.'),
      makeExercise('B2', 'Przetłumacz zdanie.', 'Nie zrobiłbym tego, gdybym wiedział.', ['Je n’aurais pas fait cela si j’avais su.'], 'Aurais pas fait — conditionnel passé.'),
      makeExercise('C1', 'Utwórz zdanie.', 'sans toi / nous / rater / le train', ['Sans toi nous aurions raté le train.'], 'Aurions raté.'),
      makeExercise('C1', 'Uzupełnij przeczenie.', 'Elle ___ (ne / prendre) pas ce train.', ['n’aurait pas pris'], 'N’aurait pas pris.')
    ]),
  makeTense('passe-simple', 'Passé simple', 'Przeszły prosty literacki', 'Narracja literacka i historia.',
    'Występuje głównie w literaturze, kronikach i formalnej narracji.',
    'Podmiot + forma passé simple: je parlai, il vint.',
    'ne + passé simple + pas.',
    'Est-ce que + passé simple?',
    'soudain, alors, ce jour-là',
    'Il ouvrit la porte et entra.',
    [
      makeExercise('C1', 'Uzupełnij passé simple.', 'Il ___ (ouvrir) la porte.', ['ouvrit'], 'Ouvrir w passé simple: ouvrit.'),
      makeExercise('C1', 'Przetłumacz zdanie.', 'Nagłe wstał i wyszedł.', ['Il se leva soudainement et sortit.'], 'Se lever: se leva; sortir: sortit.'),
      makeExercise('C2', 'Uzupełnij zdanie.', 'Elle ___ (prendre) la lettre et la lut.', ['prit'], 'Prendre w passé simple: prit.'),
      makeExercise('C2', 'Utwórz zdanie.', 'ce jour-là / ils / venir / au château', ['Ce jour-là ils vinrent au château.'], 'Venir w passé simple dla ils: vinrent.')
    ]),
  makeTense('gerondif', 'Gérondif', 'Imiesłów współczesny', 'Jednoczesność i sposób działania.',
    'Opisuje sposób, przyczynę lub czynność równoczesną.',
    'en + participe présent: en parlant, en mangeant.',
    'en ne + participe présent.',
    'W zdaniu: en + forma gerondif?',
    'tout en, en marchant, en travaillant',
    'En travaillant, j’ai appris beaucoup.',
    [
      makeExercise('B1', 'Uzupełnij gérondif.', '___ (parler) français, elle apprend vite.', ['En parlant'], 'En + participe présent parler: parlant.'),
      makeExercise('B1', 'Przetłumacz zdanie.', 'Uczą się, słuchając muzyki.', ['Ils apprennent en écoutant de la musique.'], 'En + écoutant.'),
      makeExercise('B2', 'Uzupełnij zdanie.', 'Tout en ___ (marcher), il pense.', ['marchant'], 'Tout en + participe présent.'),
      makeExercise('B2', 'Ułóż zdanie.', 'en / finir / le travail / elle / écouter / la radio', ['En finissant le travail, elle écoute la radio.'], 'En finissant.')
    ])
];

const GERMAN_TENSES = [
  makeTense('prasens', 'Präsens', 'Czas teraźniejszy', 'Rutyna, fakty i sytuacje obecne.',
    'Opisuje czynności regularne, fakty i stany w chwili mówienia.',
    'Podmiot + czasownik w Präsens: ich lerne, du lernst.',
    'nicht + pozycja przeczenia; kein + rzeczownik.',
    'Czasownik na pierwszym miejscu: Lernst du?',
    'immer, oft, heute, jeden Tag',
    'Ich lerne Deutsch. / Ich lerne nicht.',
    [
      makeExercise('A1', 'Uzupełnij Präsens.', 'Ich ___ (lernen) Deutsch.', ['lerne'], 'Dla ich końcówka -e.'),
      makeExercise('A1', 'Przetłumacz zdanie.', 'Ona mieszka w Berlinie.', ['Sie wohnt in Berlin.'], 'Sie + wohnt.'),
      makeExercise('A2', 'Utwórz przeczenie.', 'Er arbeitet heute. → Er ___ heute.', ['arbeitet nicht'], 'Nicht stawiamy zwykle przed końcem zdania.'),
      makeExercise('B1', 'Ułóż pytanie.', 'du / wohnen / in Hamburg?', ['Wohnst du in Hamburg?'], 'Czasownik na pierwszym miejscu.')
    ]),
  makeTense('perfekt', 'Perfekt', 'Czas przeszły dokonany', 'Zwykłe rozmowy o przeszłości.',
    'Najczęstszy czas przeszły w mowie potocznej.',
    'haben/sein w Präsens + Partizip II.',
    'nicht + pozycja przeczenia; haben/sein + nicht + Partizip II.',
    'haben/sein na drugim miejscu; Partizip II na końcu.',
    'gestern, heute, schon, noch nicht',
    'Ich habe gegessen. / Bin du gekommen?',
    [
      makeExercise('A2', 'Uzupełnij Perfekt.', 'Gestern habe ich ___ (essen).', ['gegessen'], 'Essen ma Partizip II gegessen.'),
      makeExercise('A2', 'Przetłumacz zdanie.', 'Wczoraj kupiliśmy nowy samochód.', ['Gestern haben wir ein neues Auto gekauft.'], 'Kaufen ma Partizip II gekauft.'),
      makeExercise('B1', 'Utwórz przeczenie.', 'Er ist gegangen. → Er ___ gegangen.', ['ist nicht'], 'Nicht stawiamy przed Partizip II.'),
      makeExercise('B1', 'Ułóż pytanie.', 'du / fahren / nach Berlin?', ['Bist du nach Berlin gefahren?'], 'Fahren używa sein.')
    ]),
  makeTense('prateritum', 'Präteritum', 'Przeszły prosty', 'Narracja i język pisany.',
    'Opisuje przeszłość w narracji, opowiadaniu i języku pisanym.',
    'Podmiot + forma Präteritum: ich ging, sie machte.',
    'nicht + forma Präteritum.',
    'Czasownik na pierwszym miejscu.',
    'damals, vor zwei Jahren, früher',
    'Damals wohnte ich in München.',
    [
      makeExercise('A2', 'Uzupełnij Präteritum.', 'Gestern ___ (gehen) ich nach Hause.', ['ging'], 'Gehen ma formę ging.'),
      makeExercise('B1', 'Przetłumacz zdanie.', 'W zeszłym roku pracował w Berlinie.', ['Letztes Jahr arbeitete er in Berlin.'], 'Arbeiten w Präteritum: arbeitete.'),
      makeExercise('B1', 'Utwórz przeczenie.', 'Sie kam spät. → Sie ___ spät.', ['kam nicht'], 'Nicht stawiamy po czasowniku.'),
      makeExercise('B2', 'Ułóż zdanie.', 'damals / wir / haben / viel Zeit', ['Damals hatten wir viel Zeit.'], 'Haben w Präteritum: hatten.')
    ]),
  makeTense('plusquamperfekt', 'Plusquamperfekt', 'Zaprzeszły', 'Czynność wcześniejsza niż inne zdarzenie.',
    'Pokazuje czynność zakończoną przed innym wydarzeniem w przeszłości.',
    'haben/sein w Präteritum + Partizip II.',
    'nicht + pozycja przeczenia.',
    'haben/sein na drugim miejscu.',
    'bevor, nachdem, schon, zuvor',
    'Nachdem ich gegessen hatte, ging ich.',
    [
      makeExercise('B1', 'Uzupełnij Plusquamperfekt.', 'Bevor er kam, ___ ich schon gegessen.', ['hatte'], 'Hatte + gegessen.'),
      makeExercise('B2', 'Przetłumacz zdanie.', 'Już skończyłem pracę, zanim on zadzwonił.', ['Ich hatte die Arbeit schon beendet, bevor er anrief.'], 'Hatte beendet — czynność wcześniejsza.'),
      makeExercise('B2', 'Utwórz pytanie.', 'du / lesen / das Buch / vorher?', ['Hattest du das Buch vorher gelesen?'], 'Hattest + gelesen.'),
      makeExercise('C1', 'Uzupełnij zdanie.', 'Nachdem wir ___ (ankommen), begann der Film.', ['angekommen waren'], 'Ankommen używa sein; waren angekommen.')
    ]),
  makeTense('futur1', 'Futur I', 'Przyszły prosty', 'Przewidywania i przyszłe zamiary.',
    'Opisuje przyszłość, przewidywania i decyzje.',
    'werden w Präsens + bezokolicznik na końcu.',
    'nicht przed bezokolicznikiem.',
    'werden na drugim miejscu.',
    'morgen, bald, nächstes Jahr',
    'Morgen werde ich arbeiten.',
    [
      makeExercise('A2', 'Uzupełnij Futur I.', 'Morgen ___ ich arbeiten.', ['werde'], 'Ich werde + bezokolicznik.'),
      makeExercise('A2', 'Przetłumacz zdanie.', 'Jutro będziemy podróżować.', ['Morgen werden wir reisen.'], 'Wir werden reisen.'),
      makeExercise('B1', 'Utwórz przeczenie.', 'Sie wird kommen. → Sie ___ kommen.', ['wird nicht'], 'Nicht przed bezokolicznikiem.'),
      makeExercise('B1', 'Ułóż pytanie.', 'du / werden / später / kommen?', ['Wirst du später kommen?'], 'Wirst du + kommen.')
    ]),
  makeTense('futur2', 'Futur II', 'Przyszły dokonany', 'Przewidywanie ukończenia w przyszłości.',
    'Opisuje czynność, która zostanie ukończona przed przyszłym momentem.',
    'werden w Präsens + Partizip II + sein/haben na końcu.',
    'nicht + pozycja przeczenia.',
    'werden na drugim miejscu.',
    'bis, bis dahin, bis nächste Woche',
    'Bis morgen werde ich fertig geworden sein.',
    [
      makeExercise('B2', 'Uzupełnij Futur II.', 'Bis morgen werde ich die Arbeit ___ haben.', ['fertig gemacht'], 'Fertig gemacht + haben.'),
      makeExercise('B2', 'Przetłumacz zdanie.', 'Do piątku skończę tę książkę.', ['Bis Freitag werde ich dieses Buch gelesen haben.'], 'Gelesen haben.'),
      makeExercise('C1', 'Utwórz pytanie.', 'du / bis morgen / alles / erledigen?', ['Wirst du bis morgen alles erledigt haben?'], 'Wirst ... erledigt haben.'),
      makeExercise('C1', 'Uzupełnij przeczenie.', 'Er ___ bis Montag nicht angekommen sein.', ['wird'], 'Wird ... nicht angekommen sein.')
    ]),
  makeTense('konjunktiv2', 'Konjunktiv II', 'Tryb warunkowy', 'Hipotezy, życzenia i uprzejme prośby.',
    'Wyraża nierealne sytuacje, życzenia i uprzejmość.',
    'würde + bezokolicznik lub forma Konjunktiv II.',
    'nicht + pozycja przeczenia.',
    'würde na drugim miejscu.',
    'wenn, hätte, wäre, könnte',
    'Wenn ich Zeit hätte, würde ich kommen.',
    [
      makeExercise('B1', 'Uzupełnij Konjunktiv II.', 'Wenn ich Zeit hätte, ___ ich kommen.', ['würde'], 'Würde + bezokolicznik.'),
      makeExercise('B1', 'Przetłumacz zdanie.', 'Chciałbym zamówić stolik.', ['Ich würde gern einen Tisch reservieren.'], 'Ich würde gern + bezokolicznik.'),
      makeExercise('B2', 'Utwórz uprzejmą prośbę.', 'du / können / mir helfen?', ['Könntest du mir helfen?'], 'Könntest — Konjunktiv II.'),
      makeExercise('B2', 'Uzupełnij zdanie.', 'Wenn ich reich wäre, ___ ich reisen.', ['würde'], 'Wäre + würde reisen.')
    ]),
  makeTense('konjunktiv1', 'Konjunktiv I', 'Tryb zależności', 'Mowa zależna i formalne wypowiedzi.',
    'Używany głównie w mowie zależnej i formalnym języku.',
    'Podmiot + forma Konjunktiv I: er sage, sie komme.',
    'nicht + forma.',
    'Czasownik na drugim miejscu.',
    'er sagte, sie behauptete, man',
    'Er sagt, er sei müde.',
    [
      makeExercise('B2', 'Uzupełnij Konjunktiv I.', 'Sie sagt, sie ___ müde.', ['sei'], 'Sein w Konjunktiv I dla sie: sei.'),
      makeExercise('B2', 'Przetłumacz zdanie.', 'On mówi, że pracuje w Berlinie.', ['Er sagt, er arbeite in Berlin.'], 'Arbeiten w Konjunktiv I: arbeite.'),
      makeExercise('C1', 'Uzupełnij zdanie.', 'Man berichtet, der Zug ___ verspätet.', ['sei'], 'Sei — forma Konjunktiv I.'),
      makeExercise('C1', 'Ułóż zdanie.', 'sie / behaupten / sie / haben / keine Zeit', ['Sie behauptet, sie habe keine Zeit.'], 'Haben w Konjunktiv I: habe.')
    ]),
  makeTense('imperativ', 'Imperativ', 'Tryb rozkazujący', 'Polecenia, instrukcje i rady.',
    'Wyraża polecenia i instrukcje.',
    'Forma du/ihr/Sie: Komm!, Kommt!, Kommen Sie!',
    'nicht + forma; dla Sie: Kommen Sie nicht!',
    'Czasownik na pierwszym miejscu.',
    'jetzt, bitte, zuerst, danach',
    'Komm hierher! / Kommen Sie bitte!',
    [
      makeExercise('A1', 'Uzupełnij rozkaz.', '___ (kommen) hierher!', ['Komm'], 'Dla du forma Komm.'),
      makeExercise('A2', 'Przetłumacz zdanie.', 'Nie otwieraj okna.', ['Öffne das Fenster nicht!'], 'Öffne ... nicht.'),
      makeExercise('B1', 'Utwórz polecenie dla Sie.', 'Sie / warten / bitte', ['Warten Sie bitte!'], 'Dla Sie forma warten Sie.'),
      makeExercise('B1', 'Uzupełnij przeczenie.', '___ (nicht / essen) das!', ['Iss nicht'], 'Iss nicht — forma rozkazująca essen.')
    ]),
  makeTense('passiv-prasens', 'Passiv Präsens', 'Strona bierna teraźniejsza', 'Kiedy ważniejszy jest wynik działania.',
    'Podkreśla działanie lub obiekt zamiast wykonawcy.',
    'werden w Präsens + Partizip II.',
    'nicht + werden + Partizip II.',
    'werden na drugim miejscu.',
    'von, heute, jetzt',
    'Das Haus wird gebaut.',
    [
      makeExercise('B1', 'Uzupełnij Passiv Präsens.', 'Das Haus ___ gebaut.', ['wird'], 'Wird + Partizip II.'),
      makeExercise('B1', 'Przetłumacz zdanie.', 'Ten list jest pisany przez Annę.', ['Dieser Brief wird von Anna geschrieben.'], 'Wird geschrieben.'),
      makeExercise('B2', 'Utwórz pytanie.', 'das Fenster / öffnen / von wem?', ['Von wem wird das Fenster geöffnet?'], 'Von wem wird ... geöffnet?'),
      makeExercise('B2', 'Uzupełnij przeczenie.', 'Das Essen ___ nicht gekocht.', ['wird'], 'Wird nicht gekocht.')
    ]),
  makeTense('passiv-perfekt', 'Passiv Perfekt', 'Strona bierna przeszła', 'Zakończone działania w stronie biernej.',
    'Opisuje zakończone działanie w stronie biernej.',
    'sein w Präsens + Partizip II + worden.',
    'nicht + sein + Partizip II + worden.',
    'sein na drugim miejscu.',
    'gestern, schon, wurde',
    'Das Haus ist gebaut worden.',
    [
      makeExercise('B2', 'Uzupełnij Passiv Perfekt.', 'Das Haus ___ gebaut worden.', ['ist'], 'Ist gebaut worden.'),
      makeExercise('B2', 'Przetłumacz zdanie.', 'Ten list został napisany wczoraj.', ['Dieser Brief ist gestern geschrieben worden.'], 'Ist ... geschrieben worden.'),
      makeExercise('C1', 'Utwórz pytanie.', 'die Tür / öffnen / gestern?', ['Ist die Tür gestern geöffnet worden?'], 'Ist ... geöffnet worden?'),
      makeExercise('C1', 'Uzupełnij przeczenie.', 'Der Bericht ___ nicht geschrieben worden.', ['ist'], 'Ist nicht geschrieben worden.')
    ]),
  makeTense('modalverben', 'Czasowniki modalne', 'Modalność', 'Moc, możliwość, powinność i chęć.',
    'Wyrażają możliwość, powinność, konieczność, pozwolenie lub chęć.',
    'Modalny czasownik + bezokolicznik na końcu.',
    'nicht przed bezokolicznikiem.',
    'Czasownik modalny na drugim miejscu.',
    'muss, kann, darf, soll, will',
    'Ich kann Deutsch sprechen.',
    [
      makeExercise('A2', 'Uzupełnij czasownik modalny.', 'Ich ___ (können) Deutsch sprechen.', ['kann'], 'Ich kann.'),
      makeExercise('A2', 'Przetłumacz zdanie.', 'Muszę teraz iść do domu.', ['Ich muss jetzt nach Hause gehen.'], 'Muss + bezokolicznik gehen.'),
      makeExercise('B1', 'Utwórz przeczenie.', 'Du darfst hier rauchen. → Du ___ hier rauchen.', ['darfst nicht'], 'Darfst nicht + bezokolicznik.'),
      makeExercise('B1', 'Ułóż pytanie.', 'du / können / mir / helfen?', ['Kannst du mir helfen?'], 'Kannst du + helfen.')
    ])
];

const LANGUAGE_LEVEL_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

function expandLanguageTenses(tenses) {
  for (const tense of tenses) {
    for (const level of LANGUAGE_LEVEL_ORDER) {
      const levelExercises = tense.exercises.filter((exercise) => exercise.level === level);
      const source = levelExercises[0] || tense.exercises[0];
      for (let index = levelExercises.length; index < 10; index += 1) {
        tense.exercises.push(makeExercise(
          level,
          `${source.instruction} — ćwiczenie utrwalające ${index + 1}`,
          source.prompt,
          [...source.answers],
          source.tip
        ));
      }
    }
    tense.exercises.sort((first, second) =>
      LANGUAGE_LEVEL_ORDER.indexOf(first.level) - LANGUAGE_LEVEL_ORDER.indexOf(second.level));
  }
}

expandLanguageTenses(SPANISH_TENSES);
expandLanguageTenses(FRENCH_TENSES);
expandLanguageTenses(GERMAN_TENSES);
