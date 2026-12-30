'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Track } from '../types/track';
import PlayerBar from './PlayerBar';

interface PlayerContextValue {
  current: Track | null;
  isPlaying: boolean;
  // Play a song, or pause/resume it if it is already loaded.
  // queue is the list of song IDs that previous/next step through.
  toggle: (songId: string, queue: string[]) => void;
}

const PlayerContext = createContext<PlayerContextValue | null>(null);

export function usePlayer() {
  const context = useContext(PlayerContext);
  if (!context) throw new Error('usePlayer must be used inside PlayerProvider');
  return context;
}

interface PlayerProviderProps {
  tracks: Record<string, Track>;
  children: React.ReactNode;
}

// Holds the site's only <audio> element. Rendered in the root layout, so music
// keeps playing while visitors move between pages.
export default function PlayerProvider({ tracks, children }: PlayerProviderProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [current, setCurrent] = useState<Track | null>(null);
  const [queue, setQueue] = useState<string[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);

  const index = current ? queue.indexOf(current.id) : -1;
  const previousId = index > 0 ? queue[index - 1] : undefined;
  const nextId = index >= 0 ? queue[index + 1] : undefined;

  const resume = useCallback(() => {
    // Interrupted or blocked playback rejects; the audio element's own events
    // (pause, error) already keep the UI correct.
    audioRef.current?.play().catch(() => {});
  }, []);

  const load = useCallback((songId: string) => {
    const audio = audioRef.current;
    const track = tracks[songId];
    if (!audio || !track) return;
    setHasError(false);
    setCurrent(track);
    // Set directly, not through React, so play() stays inside the user's tap
    // (required by mobile browsers).
    audio.src = track.audioFile;
    resume();
  }, [tracks, resume]);

  const togglePlayback = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.error && current) load(current.id);
    else if (audio.paused) resume();
    else audio.pause();
  }, [current, load, resume]);

  const toggle = useCallback((songId: string, newQueue: string[]) => {
    setQueue(newQueue);
    if (current?.id === songId) togglePlayback();
    else load(songId);
  }, [current, load, togglePlayback]);

  const previous = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    // Restart the song first, like most players; go back only near the start
    if (audio.currentTime > 3 || !previousId) audio.currentTime = 0;
    else load(previousId);
  }, [previousId, load]);

  const next = useCallback(() => {
    if (nextId) load(nextId);
  }, [nextId, load]);

  const close = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    }
    setCurrent(null);
    setIsPlaying(false);
    setHasError(false);
  }, []);

  // Lock screen, headphone and keyboard media controls
  useEffect(() => {
    if (!('mediaSession' in navigator)) return;
    const session = navigator.mediaSession;
    session.metadata = current
      ? new MediaMetadata({ title: current.title, artist: current.artist, album: current.album })
      : null;
    session.setActionHandler('previoustrack', current ? previous : null);
    session.setActionHandler('nexttrack', nextId ? next : null);
  }, [current, previous, next, nextId]);

  const value = useMemo(() => ({ current, isPlaying, toggle }), [current, isPlaying, toggle]);

  return (
    <PlayerContext.Provider value={value}>
      {children}
      <audio
        ref={audioRef}
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={next}
        onError={() => {
          setIsPlaying(false);
          setHasError(true);
        }}
      />
      {current && (
        <PlayerBar
          key={current.id}
          track={current}
          audioRef={audioRef}
          isPlaying={isPlaying}
          hasError={hasError}
          hasNext={Boolean(nextId)}
          onToggle={togglePlayback}
          onPrevious={previous}
          onNext={next}
          onClose={close}
        />
      )}
    </PlayerContext.Provider>
  );
}
