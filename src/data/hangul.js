// Every card the app can teach, in the order it introduces them.
// `say` is what text-to-speech reads aloud. A consonant can't be spoken
// on its own, so consonants are paired with ㅏ (ㄱ -> 가) and vowels with
// the silent ㅇ (ㅏ -> 아).

export const UNITS = [
  { id: 1, title: 'Basic vowels' },
  { id: 2, title: 'First consonants' },
  { id: 3, title: 'More consonants' },
  { id: 4, title: 'Y-vowels' },
  { id: 5, title: 'Aspirated consonants' },
  { id: 6, title: 'First words' },
]

export const CARDS = [
  // Unit 1 — basic vowels
  { id: 'v-a',  unit: 1, type: 'vowel', char: 'ㅏ', roman: 'a',  say: '아', hint: '"a" as in father' },
  { id: 'v-eo', unit: 1, type: 'vowel', char: 'ㅓ', roman: 'eo', say: '어', hint: '"u" as in cup' },
  { id: 'v-o',  unit: 1, type: 'vowel', char: 'ㅗ', roman: 'o',  say: '오', hint: '"o" as in go' },
  { id: 'v-u',  unit: 1, type: 'vowel', char: 'ㅜ', roman: 'u',  say: '우', hint: '"oo" as in moon' },
  { id: 'v-eu', unit: 1, type: 'vowel', char: 'ㅡ', roman: 'eu', say: '으', hint: 'like "oo" with your lips flat, not rounded' },
  { id: 'v-i',  unit: 1, type: 'vowel', char: 'ㅣ', roman: 'i',  say: '이', hint: '"ee" as in see' },

  // Unit 2 — first consonants
  { id: 'c-g', unit: 2, type: 'consonant', char: 'ㄱ', roman: 'g/k', say: '가', hint: 'between g and k; looks like a gun' },
  { id: 'c-n', unit: 2, type: 'consonant', char: 'ㄴ', roman: 'n',   say: '나', hint: 'n; looks like a nose in profile' },
  { id: 'c-d', unit: 2, type: 'consonant', char: 'ㄷ', roman: 'd/t', say: '다', hint: 'between d and t; looks like a door' },
  { id: 'c-r', unit: 2, type: 'consonant', char: 'ㄹ', roman: 'r/l', say: '라', hint: 'a quick flap between r and l' },
  { id: 'c-m', unit: 2, type: 'consonant', char: 'ㅁ', roman: 'm',   say: '마', hint: 'm; a closed mouth' },

  // Unit 3 — more consonants
  { id: 'c-b',  unit: 3, type: 'consonant', char: 'ㅂ', roman: 'b/p', say: '바', hint: 'between b and p; looks like a bucket' },
  { id: 'c-s',  unit: 3, type: 'consonant', char: 'ㅅ', roman: 's',   say: '사', hint: 's; looks like a standing person' },
  { id: 'c-ng', unit: 3, type: 'consonant', char: 'ㅇ', roman: 'silent / ng', say: '응', hint: 'silent at the start of a syllable, "ng" at the end' },
  { id: 'c-j',  unit: 3, type: 'consonant', char: 'ㅈ', roman: 'j',   say: '자', hint: 'j' },
  { id: 'c-h',  unit: 3, type: 'consonant', char: 'ㅎ', roman: 'h',   say: '하', hint: 'h; a person wearing a hat' },

  // Unit 4 — y-vowels (add a second stroke = add a "y")
  { id: 'v-ya',  unit: 4, type: 'vowel', char: 'ㅑ', roman: 'ya',  say: '야', hint: 'ㅏ + extra stroke = "ya"' },
  { id: 'v-yeo', unit: 4, type: 'vowel', char: 'ㅕ', roman: 'yeo', say: '여', hint: 'ㅓ + extra stroke = "yuh"' },
  { id: 'v-yo',  unit: 4, type: 'vowel', char: 'ㅛ', roman: 'yo',  say: '요', hint: 'ㅗ + extra stroke = "yo"' },
  { id: 'v-yu',  unit: 4, type: 'vowel', char: 'ㅠ', roman: 'yu',  say: '유', hint: 'ㅜ + extra stroke = "you"' },

  // Unit 5 — aspirated consonants (an extra stroke = a puff of air)
  { id: 'c-ch', unit: 5, type: 'consonant', char: 'ㅊ', roman: 'ch', say: '차', hint: 'ㅈ with a puff of air' },
  { id: 'c-k',  unit: 5, type: 'consonant', char: 'ㅋ', roman: 'k',  say: '카', hint: 'ㄱ with a puff of air' },
  { id: 'c-t',  unit: 5, type: 'consonant', char: 'ㅌ', roman: 't',  say: '타', hint: 'ㄷ with a puff of air' },
  { id: 'c-p',  unit: 5, type: 'consonant', char: 'ㅍ', roman: 'p',  say: '파', hint: 'ㅂ with a puff of air' },

  // Unit 6 — words you can already read (mostly loanwords)
  { id: 'w-coffee', unit: 6, type: 'word', char: '커피',  roman: 'keo-pi',   say: '커피',  hint: 'coffee' },
  { id: 'w-seoul',  unit: 6, type: 'word', char: '서울',  roman: 'seo-ul',   say: '서울',  hint: 'Seoul' },
  { id: 'w-banana', unit: 6, type: 'word', char: '바나나', roman: 'ba-na-na', say: '바나나', hint: 'banana' },
  { id: 'w-ramyeon',unit: 6, type: 'word', char: '라면',  roman: 'ra-myeon', say: '라면',  hint: 'ramen' },
  { id: 'w-kimchi', unit: 6, type: 'word', char: '김치',  roman: 'gim-chi',  say: '김치',  hint: 'kimchi' },
  { id: 'w-hana',   unit: 6, type: 'word', char: '하나',  roman: 'ha-na',    say: '하나',  hint: 'one' },
  { id: 'w-taxi',   unit: 6, type: 'word', char: '택시',  roman: 'taek-si',  say: '택시',  hint: 'taxi' },
  { id: 'w-pizza',  unit: 6, type: 'word', char: '피자',  roman: 'pi-ja',    say: '피자',  hint: 'pizza' },
]

export const CARD_BY_ID = Object.fromEntries(CARDS.map((c) => [c.id, c]))

// What a "read" question asks the learner to pick: sound for letters, meaning for words.
export const answerLabel = (card) => (card.type === 'word' ? card.hint : card.roman)
