// Quiz title shown on the start screen.
export const QUIZ_TITLE = 'Riigihanked'

// All questions. The order is shuffled for every player.
//
// Three question types:
//
//   choice  – pick one option.  `answer` is the index of the correct option (0 = A, 1 = B, ...).
//   typed   – type the answer.  `answer` is a list of accepted answers.
//             Capital letters and extra spaces are ignored (õ, ä, ö, ü still matter).
//   letters – classic hangman: guess the word letter by letter. `answer` is the word.
//
// `text` may contain empty lines (\n\n) to separate a situation description from the question.

export const QUESTIONS = [
  {
    type: 'typed',
    text: 'Kuidas nimetatakse organisatsiooni või isikut, kes korraldab riigihanke?',
    answer: ['Hankija'],
  },
  {
    type: 'letters',
    text: 'Kuidas nimetatakse ettevõtjat, kes esitab hankes pakkumuse?',
    answer: 'Pakkuja',
  },
  {
    type: 'typed',
    text: 'Kuidas nimetatakse riigihanke tulemusena sõlmitavat lepingut?',
    answer: ['Hankeleping'],
  },
  {
    type: 'letters',
    text: 'Kuidas nimetatakse dokumente, milles on kirjeldatud hankega seotud nõuded?',
    answer: 'Hankedokumendid',
  },
  {
    type: 'typed',
    text: 'Kuidas nimetatakse ettevõtjat, kes esitab hankemenetluses osalemise taotluse?',
    answer: ['Taotleja'],
  },
  {
    type: 'choice',
    text:
      'Hankija korraldab riigihanke. Üks pakkujatest on ettevõte, mille töötaja kuulub pakkumusi hindavasse komisjoni. See töötaja osaleb hindamisel ja mõjutab võitja valimist.\n\n' +
      'Kuidas peaks hankija sellises olukorras toimima?',
    options: [
      'Mitte midagi ette võtma, kui selle ettevõtte pakkumus on kõige odavam.',
      'Tagama huvide konflikti vältimise ja kõrvaldama seotud isiku hankemenetluses osalemisest.',
      'Andma sellele ettevõttele pakkumuse ettevalmistamiseks rohkem aega.',
      'Hindama ainult pakkumuse maksumust, arvestamata osalejate vahelisi seoseid.',
    ],
    answer: 1,
  },
]
