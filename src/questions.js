// Quiz title shown on the start screen.
export const QUIZ_TITLE = 'Riigihanked'

// All questions. The order is shuffled for every player (and so are the options of "choice" questions,
// so never write an option that refers to others by position, like "all of the above").
//
// Three question types:
//
//   choice  – pick one option.  `answer` is the index of the correct option (0 = A, 1 = B, ...).
//   typed   – type the answer.  `answer` is a list of accepted answers.
//             Capital letters and extra spaces are ignored (õ, ä, ö, ü still matter).
//   letters – classic hangman: guess the word letter by letter. `answer` is a single word
//             (letters A-Z, Š, Ž, Õ, Ä, Ö, Ü — no Q, W, X, Y).
//
// `text` may contain empty lines (\n\n) to separate a situation description from the question.

export const QUESTIONS = [
  // ---------- I osa. Lühivastustega küsimused ----------
  {
    type: 'typed',
    text: 'Kuidas nimetatakse lühidalt organit, kes lahendab riigihangete seaduse võimaliku rikkumisega seotud vaidlusi esmatasandil? Kirjuta lühend.',
    answer: ['VAKO'],
  },
  {
    type: 'typed',
    text: 'Millise ministeeriumi ülesanne on teostada riiklikku järelevalvet riigihangete seaduse täitmise üle? Kirjuta ühe sõnaga.',
    answer: ['Rahandusministeerium'],
  },
  {
    type: 'typed',
    text: 'Mitu eurot on avaliku sektori hankija jaoks asjade ja teenuste lihthanke piirmäär? Kirjuta numbritega.',
    answer: ['60000', '60 000'],
  },
  {
    type: 'letters',
    text: 'Kuidas nimetatakse ettevõtjat, kes on esitanud riigihankes hankijale pakkumuse või esialgse pakkumuse?',
    answer: 'Pakkuja',
  },
  {
    type: 'typed',
    text: 'Mis tähekombinatsiooniga tähistatakse lühidalt riigihanke alusdokumente?',
    answer: ['RHAD'],
  },
  {
    type: 'typed',
    text: 'Kuidas nimetatakse tehingut, mille avaliku sektori hankija sõlmib enda poolt kontrollitava juriidilise isikuga (nn tehing tütarettevõttega)? Kirjuta ühe sõnaga.',
    answer: ['Sisetehing'],
  },
  {
    type: 'typed',
    text: 'Mis on kõige levinum hankemenetluse liik Eestis, mida kasutatakse üle 80% kõikidest hangetest?',
    answer: ['Avatud hankemenetlus'],
  },
  {
    type: 'letters',
    text: 'Kuidas nimetatakse dokumenti, mille pakkuja esitab esialgse tõendina oma kvalifikatsiooni ja kõrvaldamise aluste puudumise kohta?',
    answer: 'Hankepass',
  },
  {
    type: 'typed',
    text: 'Kas riigihanke eeldatav maksumus määratakse koos käibemaksuga või ilma käibemaksuta? Kirjuta kahe sõnaga.',
    answer: ['Ilma käibemaksuta'],
  },
  {
    type: 'letters',
    text: 'Kuidas nimetatakse ettevõtjat, kes on esitanud riigihankes osalemise taotluse?',
    answer: 'Taotleja',
  },
  {
    type: 'typed',
    text: 'Mitu tööpäeva on lihthankemenetluses tehtud hankija otsuse vaidlustamise tähtaeg? Kirjuta numbritega.',
    answer: ['3'],
  },
  {
    type: 'typed',
    text: 'Milline hankemenetluse liik on loodud selleks, et arendada välja uus innovaatiline toode või teenus ja see hiljem ilma eraldi hanketa osta?',
    answer: ['Innovatsioonipartnerlus'],
  },
  {
    type: 'typed',
    text: 'Mitu päeva on aega vaidlustada hankelepingut alates hankelepingu sõlmimise teate registris avaldamisest? Kirjuta numbritega.',
    answer: ['30'],
  },

  // ---------- II osa. Valikvastustega küsimused ----------
  {
    type: 'choice',
    text: 'Millisel juhul on hankijal keelatud riigihanget osadeks jaotada?',
    options: [
      'Kui tegemist on ehitustöödega, mis asuvad erinevates maakondades',
      'Kui osadeks jaotamine soodustab väike- ja keskmise suurusega ettevõtete osalemist',
      'Kui eesmärk on eirata seaduses kehtestatud korda või piirmäärasid funktsionaalselt koos toimivate asjade puhul',
      'Kui hankija soovib sõlmida raamlepingut mitme pakkujaga',
    ],
    answer: 2,
  },
  {
    type: 'choice',
    text: 'Milline on ehitustööde lihthanke piirmäär klassikalises sektoris (avaliku sektori hankijale)?',
    options: ['30 000 eurot', '60 000 eurot', '150 000 eurot', '300 000 eurot'],
    answer: 1,
  },
  {
    // Põhjendus: RHS § 85 lg 1 kohaselt peavad pakkumuste hindamise kriteeriumid olema seotud hankelepingu
    // esemega ja tagama reaalse konkurentsi. Pakkuja üldine keskkonnapoliitika, mis ei ole seotud konkreetse
    // hankelepingu täitmisega, puudutab pakkujat ennast, mitte esitatud pakkumust.
    type: 'choice',
    text: 'Hankija annab punkte pakkuja üldise keskkonnapoliitika eest, mis ei ole konkreetse hankelepingu esemega seotud. Kas see on sobiv hindamiskriteerium?',
    options: ['Üldjuhul ei', 'Jah, alati', 'Ainult juhul, kui pakkuja on suur ettevõte', 'Jah, kui see on odavaim pakkumus'],
    answer: 0,
  },
  {
    type: 'choice',
    text: 'Mis on piiratud hankemenetluse peamine erinevus võrreldes avatud hankemenetlusega?',
    options: [
      'Piiratud hankemenetluses ei kontrollita kunagi pakkujate kvalifikatsiooni',
      'Pakkumuse saavad esitada üksnes need objektiivsete kriteeriumide alusel valitud taotlejad, kellele hankija teeb ettepaneku',
      'Piiratud hankemenetlust tohib kasutada ainult kaitse- ja julgeolekuvaldkonnas',
      'Piiratud hankemenetluses puudub riigihanke alusdokumentide koostamise kohustus',
    ],
    answer: 1,
  },
  {
    type: 'choice',
    text: 'Milliseid kriteeriume EI TOHI hankija kasutada pakkumuste hindamise kriteeriumidena?',
    options: [
      'Esteetika ja kasutusmugavus',
      'Keskkonnahoidlikkuse kriteeriumid',
      'Varasemaid täidetud lepinguid iseloomustavaid näitajaid',
      'Olelusringi kulusid',
    ],
    answer: 2,
  },
  {
    type: 'choice',
    text: 'Millisel juhul jätab VAKO vaidlustuse läbi vaatamata?',
    options: [
      'Kui vaidlustaja ei ole kõrvaldanud puudusi määratud tähtajaks',
      'Kui hankija ei ilmu VAKO istungile kohale',
      'Kui vaidlustuse esitab välisriigi ettevõtja',
      'Kui riigihanke maksumus jääb alla rahvusvahelise piirmäära',
    ],
    answer: 0,
  },
  {
    type: 'choice',
    text: 'Hankija ostab arvuteid ja kirjeldab nende tehnilisi omadusi. Millise dokumendi osas tuleb nõuded esitada?',
    options: ['Ettevõtte põhikirjas', 'Vaidlustuskomisjoni otsuses', 'Pakkuja CV-s', 'Tehnilises kirjelduses'],
    answer: 3,
  },
  {
    type: 'choice',
    text: 'Mida ei kontrolli Rahandusministeerium riikliku järelevalvemenetluse käigus?',
    options: [
      'Hankija tegevuse õiguspärasust',
      'Riigihangete seaduse nõuete täitmist',
      'Hankija tegevuse otstarbekust ja otsuste tulemuslikkust',
      'Valimipõhise kontrolli käigus kogutud dokumente',
    ],
    answer: 2,
  },
  {
    type: 'choice',
    text: 'Milline on ehitustööde hankelepingute puhul periood, mille jooksul täidetud varasemate lepingute nimekirja võib hankija pakkujalt kvalifikatsiooni kontrollimiseks küsida?',
    options: ['Viimase 12 kuu jooksul', 'Viimase 36 kuu jooksul', 'Viimase 60 kuu jooksul', 'Viimase 10 aasta jooksul'],
    answer: 2,
  },
  {
    // Põhjendus: RHS § 28 lg 1 järgi tuleb sama riigihanke eri osade eeldatavad maksumused summeerida. Selle
    // eesmärk on tagada, et eraldi menetluste läbiviimine ei võimaldaks vältida asjakohaste menetlusreeglite
    // kohaldumist. RHS § 28 lg 2 järgi tuleb ühe riigihankena käsitada eelkõige selliste asjade ostmist ja
    // teenuste või ehitustööde tellimist, mis funktsionaalselt toimivad koos või on vajalikud sama eesmärgi
    // saavutamiseks.
    type: 'choice',
    text: 'Hankija jagab sama eesmärgiga ja sarnaseid asju ostu mitmeks hankeks, et vältida piirmäära. Millise põhimõttega on probleem?',
    options: [
      'Vaid hindamismetoodikaga',
      'Hanke osadeks jaotamise ning maksumuse määramise reeglitega',
      'Vaid lepingu garantiiga',
      'Ühegi reegliga',
    ],
    answer: 1,
  },
  {
    type: 'choice',
    text: 'Mitu tööpäeva on hankijal aega esitada VAKO-le kirjalik vastus vaidlustusele?',
    options: ['1 tööpäev', '3 tööpäeva', '5 tööpäeva', '10 tööpäeva'],
    answer: 1,
  },
  {
    type: 'choice',
    text: 'Millega lõpeb hankemenetlus?',
    options: [
      'Hankelepingu või raamlepingu sõlmimisega',
      'Kõikide pakkumuste tagasilükkamisega põhjusel, et ühtegi pakkumust ei tunnistatud riigihanke alusdokumentidele vastavaks või kõigi pakkumuste maksumus oli põhjendamatult madal',
      'Kõikide pakkumuste tagasilükkamisega käesoleva seaduse §-s 116 sätestatud alustel',
      // The original wording was "Kõik eespool nimetatud" — it breaks when options are shuffled.
      'Kõik teised vastusevariandid',
    ],
    answer: 3,
  },
]
