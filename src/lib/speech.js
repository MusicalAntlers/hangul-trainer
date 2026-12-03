// Text-to-speech through the browser's built-in Web Speech API.
// Free and offline-friendly; quality depends on the device's Korean voice.
// Swap `speak` for a cloud TTS call later if you want a more natural voice.

let koreanVoice = null

function pickVoice() {
  if (typeof speechSynthesis === 'undefined') return
  const voices = speechSynthesis.getVoices()
  koreanVoice =
    voices.find((v) => v.lang === 'ko-KR' && /google|yuna|sora|heami/i.test(v.name)) ||
    voices.find((v) => v.lang?.toLowerCase().startsWith('ko')) ||
    null
}

if (typeof speechSynthesis !== 'undefined') {
  pickVoice()
  speechSynthesis.addEventListener?.('voiceschanged', pickVoice)
}

export const speechSupported = () => typeof speechSynthesis !== 'undefined'
export const hasKoreanVoice = () => {
  pickVoice()
  return !!koreanVoice
}

export function speak(text, { slow = false } = {}) {
  if (!speechSupported()) return
  speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = 'ko-KR'
  if (koreanVoice) u.voice = koreanVoice
  u.rate = slow ? 0.5 : 0.85
  speechSynthesis.speak(u)
}
