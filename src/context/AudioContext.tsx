import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { birthdayConfig } from "../config/birthday";

interface AudioContextValue {
  isPlaying: boolean;
  isMuted: boolean;
  hasStarted: boolean;
  begin: () => void;
  toggleMute: () => void;
}

const AudioCtx = createContext<AudioContextValue | null>(null);

export function AudioProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  const begin = useCallback(() => {
    setHasStarted(true);
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.35;
    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  }, []);

  const toggleMute = useCallback(() => {
    const audio = audioRef.current;
    setIsMuted((prev) => {
      const next = !prev;
      if (audio) audio.muted = next;
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({ isPlaying, isMuted, hasStarted, begin, toggleMute }),
    [isPlaying, isMuted, hasStarted, begin, toggleMute]
  );

  return (
    <AudioCtx.Provider value={value}>
      {children}
      <audio ref={audioRef} src={birthdayConfig.music} loop preload="none" />
    </AudioCtx.Provider>
  );
}

export function useAudio() {
  const ctx = useContext(AudioCtx);
  if (!ctx) throw new Error("useAudio must be used within AudioProvider");
  return ctx;
}
