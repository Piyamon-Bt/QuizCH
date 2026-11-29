import { useCallback, useEffect, useState } from 'react';

/** Mandarin text-to-speech via the browser Web Speech API (no external service). */
export function useSpeech(rate = 0.85) {
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [voice, setVoice] = useState<SpeechSynthesisVoice | null>(null);

  useEffect(() => {
    if (!supported) return;
    const pick = () => {
      const voices = window.speechSynthesis.getVoices();
      const zh =
        voices.find((v) => v.lang === 'zh-CN') ??
        voices.find((v) => v.lang.replace('_', '-').toLowerCase().startsWith('zh-cn')) ??
        voices.find((v) => v.lang.toLowerCase().startsWith('zh')) ??
        null;
      setVoice(zh);
    };
    pick();
    window.speechSynthesis.addEventListener('voiceschanged', pick);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', pick);
  }, [supported]);

  const speak = useCallback(
    (text: string) => {
      if (!supported) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'zh-CN';
      if (voice) u.voice = voice;
      u.rate = rate;
      window.speechSynthesis.speak(u);
    },
    [supported, voice, rate],
  );

  return { supported, hasChineseVoice: !!voice, speak };
}
