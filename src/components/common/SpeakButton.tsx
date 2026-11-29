import { Volume2, VolumeX } from 'lucide-react';
import { useAppStore } from '../../hooks/useAppStore';
import { useSpeech } from '../../hooks/useSpeech';

export function SpeakButton({ text, label = 'ฟังเสียง', size = 18 }: { text: string; label?: string; size?: number }) {
  const { state } = useAppStore();
  const { supported, hasChineseVoice, speak } = useSpeech(state.preferences.speechRate);
  if (!supported) return null;
  const title = hasChineseVoice ? label : `${label} (ไม่พบเสียงภาษาจีนในเบราว์เซอร์นี้ อาจออกเสียงไม่ถูกต้อง)`;
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        speak(text);
      }}
      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-primary hover:bg-secondary"
      aria-label={title}
      title={title}
    >
      {hasChineseVoice ? <Volume2 size={size} /> : <VolumeX size={size} />}
    </button>
  );
}
