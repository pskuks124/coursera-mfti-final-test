import { reactive } from 'vue'

const emojiPool = reactive([
  '🐶',
  '🐱',
  '🐭',
  '🐹',
  '🐰',
  '🐻',
  '🐼',
  '🐨',
  '🐯',
  '🦁',
  '🐮',
  '🐷',
  '🐸',
  '🐙',
  '🐵',
  '🦄',
  '🐞',
  '🦀',
  '🐟',
  '🐊',
  '🐓',
  '🦃',
  '🐿'
])

function pickEmojiSet(setSize) {
  const setArr = []
  while (setArr.length < setSize) {
    const j = Math.floor(Math.random() * emojiPool.length)
    if (!setArr.includes(emojiPool[j])) {
      setArr.push(emojiPool[j])
    }
  }
  return setArr
}
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (arr.length - 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}
export function createShuffledEmojiPairs(selectCount, setSize) {
  const chosenEmojis = pickEmojiSet(setSize)
  const shuffledPairs = shuffle(Array(selectCount).fill(chosenEmojis).flat())
  return shuffledPairs.map((el, index) => ({
    key: index,
    content: el,
    flipped: false,
    background: '#fff'
  }))
}
