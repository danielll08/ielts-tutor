/**
 * Speech synthesis utility for native English pronunciation
 * Supports Oxford / Cambridge style British English (en-GB) and American English (en-US)
 */

export const playPronunciation = (
  text: string,
  preferredAccent: 'en-GB' | 'en-US' = 'en-GB'
): Promise<void> => {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      resolve();
      return;
    }

    try {
      window.speechSynthesis.cancel();

      const cleanText = text.trim();
      if (!cleanText) {
        resolve();
        return;
      }

      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.rate = 0.92; // Clear, deliberate academic tempo
      utterance.pitch = 1.0;
      utterance.lang = preferredAccent;

      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        // Find best matching voice: exact accent -> general English -> fallback
        const match =
          voices.find((v) => v.lang.toLowerCase() === preferredAccent.toLowerCase()) ||
          voices.find((v) => v.lang.toLowerCase().startsWith('en-gb')) ||
          voices.find((v) => v.lang.toLowerCase().startsWith('en-us')) ||
          voices.find((v) => v.lang.toLowerCase().startsWith('en'));

        if (match) {
          utterance.voice = match;
        }
      }

      utterance.onend = () => resolve();
      utterance.onerror = () => resolve();

      window.speechSynthesis.speak(utterance);
    } catch {
      resolve();
    }
  });
};
