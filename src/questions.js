// Quiz title shown on the start screen.
export const QUIZ_TITLE = 'Riigihanked'

// All questions. The order is shuffled for every player (and so are the options of "choice" questions,
// so never write an option that refers to others by position, like "all of the above").
//
// Three question types:
//
//   choice  – pick one option.  `answer` is the index of the correct option (0 = A, 1 = B, ...).
//   typed   – type the answer.  `answer` is a list of accepted answers.
//             Capitals, spaces and punctuation are ignored ("Hanke pass" = "hankepass"), so only list
//             genuinely different wordings. õ, ä, ö, ü, š, ž still matter.
//   letters – classic hangman: guess the word letter by letter. `answer` is a single word
//             (letters A-Z, Š, Ž, Õ, Ä, Ö, Ü — no Q, W, X, Y).
//
// Every question can have an optional `explanation`, shown to the player after answering.
// `text` may contain empty lines (\n\n) to separate a situation description from the question.

export const QUESTIONS = [
  // ---------- I osa. Lühivastustega küsimused ----------
  {
    type: 'typed',
    text: 'Kuidas nimetatakse lühidalt organit, kes lahendab riigihangete seaduse võimaliku rikkumisega seotud vaidlusi esmatasandil? Kirjuta lühend.',
    answer: ['VAKO'],
    explanation: 'VAKO ülesanne on vaidlustusmenetluse juhtimine ja vaidlustuste lahendamine.',
  },
  {
    type: 'typed',
    text: 'Millise ministeeriumi ülesanne on teostada riiklikku järelevalvet riigihangete seaduse täitmise üle? Kirjuta ühe sõnaga.',
    answer: ['Rahandusministeerium', 'Rahandusministeeriumi'],
    explanation:
      'Riigihangete seaduse (RHS) ja selle alusel antud õigusaktide täitmise üle teostab riiklikku järelevalvet Rahandusministeerium.',
  },
  {
    type: 'typed',
    text: 'Mitu eurot on avaliku sektori hankija jaoks asjade ja teenuste lihthanke piirmäär? Kirjuta numbritega.',
    answer: ['30000', '30000 eurot'],
    explanation: 'Avaliku sektori hankija asjade või teenuste hankelepingu lihthanke piirmäär on 30 000 eurot.',
  },
  {
    type: 'letters',
    text: 'Kuidas nimetatakse ettevõtjat, kes on esitanud riigihankes hankijale pakkumuse või esialgse pakkumuse?',
    answer: 'Pakkuja',
    explanation:
      'Pakkuja on isik, ettevõte või organisatsioon, kes pakub toodet või teenust või esitab pakkumuse lepingu sõlmimiseks.',
  },
  {
    type: 'typed',
    text: 'Mis tähekombinatsiooniga tähistatakse lühidalt riigihanke alusdokumente?',
    answer: ['RHAD'],
    explanation: 'RHAD tähendab eesti riigihankeõiguses riigihanke alusdokumenti.',
  },
  {
    type: 'typed',
    text: 'Kuidas nimetatakse tehingut, mille avaliku sektori hankija sõlmib enda poolt kontrollitava juriidilise isikuga (nn tehing tütarettevõttega)? Kirjuta ühe sõnaga.',
    answer: ['Sisetehing'],
    explanation:
      'Sisetehing on riigihangete seaduse kohane hankeleping, mille avaliku sektori hankija sõlmib temast juriidiliselt eraldiseisva era- või avalik-õigusliku isikuga ilma avalikku riigihanget korraldamata.',
  },
  {
    type: 'typed',
    text: 'Mis on kõige levinum hankemenetluse liik Eestis, mida kasutatakse üle 80% kõikidest hangetest?',
    answer: ['Avatud hankemenetlus', 'Avatud menetlus'],
    explanation: 'Avatud hankemenetlus on Eestis kõige levinum ja tavapärasem riigihanke vorm.',
  },
  {
    type: 'letters',
    text: 'Kuidas nimetatakse dokumenti, mille pakkuja esitab esialgse tõendina oma kvalifikatsiooni ja kõrvaldamise aluste puudumise kohta?',
    answer: 'Hankepass',
    explanation:
      'Hankepass on riigihangetes kasutatav ettevõtja enda kinnitus, mis toimib esialgse tõendina, et puuduvad kõrvaldamise alused ja ettevõtja vastab kvalifitseerimistingimustele.',
  },
  {
    type: 'typed',
    text: 'Kas riigihanke eeldatav maksumus määratakse koos käibemaksuga või ilma käibemaksuta? Kirjuta kahe sõnaga.',
    answer: ['Ilma käibemaksuta', 'Käibemaksuta', 'Ilma KM-ta'],
    explanation:
      'Riigihangete seaduse kohaselt on eeldatav maksumus käibemaksuta arvestatud kogusumma, mida hankija eeldatavalt hankelepingu täitmisel maksab, võttes arvesse muu hulgas tulevikus tekkivaid kohustusi ja lepingu uuendamist.',
  },
  {
    type: 'letters',
    text: 'Kuidas nimetatakse ettevõtjat, kes on esitanud riigihankes osalemise taotluse?',
    answer: 'Taotleja',
    explanation:
      'Taotleja on isik, kes esitab hankijale hankemenetluses osalemise taotluse (näiteks piiratud hankemenetluses või väljakuulutamisega läbirääkimistega hankemenetluses).',
  },
  {
    type: 'typed',
    text: 'Mitu tööpäeva jooksul tuleb esitada VAKO-le vaidlustus erireeglitega lihthankemenetluses tehtud hankija otsuse peale?',
    answer: ['3', 'kolm', '3 tööpäeva', 'kolm tööpäeva'],
    explanation:
      'RHS § 189 lg 4 kohaselt tuleb erireeglitega lihthankemenetluses tehtud hankija otsuse vaidlustamiseks esitada vaidlustus VAKO-le kolme tööpäeva jooksul alates päevast, mil vaidlustaja sai teada või pidi teada saama oma õiguste rikkumisest või huvide kahjustamisest. Vaidlustust ei saa aga esitada pärast hankelepingu sõlmimist.',
  },
  {
    type: 'typed',
    text: 'Milline hankemenetluse liik on loodud selleks, et arendada välja uus innovaatiline toode või teenus ja see hiljem ilma eraldi hanketa osta?',
    answer: ['Innovatsioonipartnerlus'],
    explanation:
      'Innovatsioonipartnerlus on riigihankemenetluse liik, mille eesmärk on töötada välja turul veel puuduvaid innovaatilisi asju, teenuseid või ehitustöid ning neid seejärel hankida.',
  },
  {
    type: 'typed',
    text: 'Mitu päeva on aega vaidlustada hankelepingut alates hankelepingu sõlmimise teate registris avaldamisest? Kirjuta numbritega.',
    answer: ['30', '30 päeva'],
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
    explanation:
      'Hankija ei või jaotada riigihanget osadeks eesmärgiga vältida seaduses sätestatud korda või nõudeid. Kui osad toimivad funktsionaalselt koos või on vajalikud sama eesmärgi saavutamiseks, tuleb nende eeldatavad maksumused summeerida.',
  },
  {
    type: 'choice',
    text: 'Milline on ehitustööde lihthanke piirmäär klassikalises sektoris (avaliku sektori hankijale)?',
    options: ['30 000 eurot', '60 000 eurot', '150 000 eurot', '300 000 eurot'],
    answer: 1,
    explanation: 'Avaliku sektori hankija ehitustööde hankelepingu lihthanke piirmäär on 60 000 eurot.',
  },
  {
    type: 'choice',
    text: 'Hankija annab punkte pakkuja üldise keskkonnapoliitika eest, mis ei ole konkreetse hankelepingu esemega seotud. Kas see on sobiv hindamiskriteerium?',
    options: ['Üldjuhul ei', 'Jah, alati', 'Ainult juhul, kui pakkuja on suur ettevõte', 'Jah, kui see on odavaim pakkumus'],
    answer: 0,
    explanation:
      'RHS § 85 lg 1 kohaselt peavad pakkumuste hindamise kriteeriumid olema seotud hankelepingu esemega ja tagama reaalse konkurentsi. Pakkuja üldine keskkonnapoliitika, mis ei ole seotud konkreetse hankelepingu täitmisega, puudutab pakkujat ennast, mitte esitatud pakkumust.',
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
    explanation:
      'Piiratud hankemenetluses võib osalemise taotluse esitada iga ettevõtja, kuid pakkumuse esitamise ettepaneku saavad ainult hankija valitud taotlejad. Valik tehakse objektiivsete ja mittediskrimineerivate kriteeriumide alusel.',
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
    explanation:
      'Pakkumuste hindamise kriteeriumid peavad olema seotud hankelepingu esemega ning hindama pakkumust, mitte üldiselt pakkuja varasemat kogemust või võimekust. Varasemate täidetud lepingute näitajad iseloomustavad üldjuhul pakkuja kogemust ja kvalifikatsiooni, mitte konkreetse pakkumuse kvaliteeti.',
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
    explanation:
      'VAKO võib määrata vaidlustajale tähtaja vaidlustuses esinevate puuduste kõrvaldamiseks. Kui vaidlustaja puudusi tähtajaks ei kõrvalda, võib vaidlustus jääda läbi vaatamata. Teised vastusevariandid ei kirjelda küsimuses nimetatud menetluslikku puudust.',
  },
  {
    type: 'choice',
    text: 'Hankija ostab arvuteid ja kirjeldab nende tehnilisi omadusi. Millise dokumendi osas tuleb nõuded esitada?',
    options: ['Ettevõtte põhikirjas', 'Vaidlustuskomisjoni otsuses', 'Pakkuja CV-s', 'Tehnilises kirjelduses'],
    answer: 3,
    explanation:
      'Tehniline kirjeldus on riigihanke alusdokumendi osa, milles hankija määrab hankelepingu esemeks olevate asjade, teenuste või ehitustööde omadused ja neile esitatavad tehnilised nõuded.',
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
    explanation:
      'Riikliku järelevalvemenetluse käigus ei tee Rahandusministeerium riigihangete seaduse täitmise üle järelevalvet tehes otstarbekuse ega tulemuslikkuse hindamist.',
  },
  {
    type: 'choice',
    text: 'Milline on ehitustööde hankelepingute puhul periood, mille jooksul täidetud varasemate lepingute nimekirja võib hankija pakkujalt kvalifikatsiooni kontrollimiseks küsida?',
    options: ['Viimase 12 kuu jooksul', 'Viimase 36 kuu jooksul', 'Viimase 60 kuu jooksul', 'Viimase 10 aasta jooksul'],
    answer: 2,
    explanation: 'Ehitustööde hankelepingute puhul on see periood riigihanke algamisele eelnev 60 kuud (5 aastat).',
  },
  {
    type: 'choice',
    text: 'Hankija jagab sama eesmärgiga ja sarnaseid asju ostu mitmeks hankeks, et vältida piirmäära. Millise põhimõttega on probleem?',
    options: [
      'Vaid hindamismetoodikaga',
      'Hanke osadeks jaotamise ning maksumuse määramise reeglitega',
      'Vaid lepingu garantiiga',
      'Ühegi reegliga',
    ],
    answer: 1,
    explanation:
      'Hankija ei tohi jagada sama eesmärgiga ja sarnaste asjade ostmist kunstlikult mitmeks hankeks selleks, et vältida riigihanke piirmäära või seaduses sätestatud hankemenetluse kohaldamist. Hanke eeldatava maksumuse määramisel tuleb arvestada sarnaste ostude kogumaksumust ning lähtuda hanke osadeks jaotamise reeglitest.',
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
