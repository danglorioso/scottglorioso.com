'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaPause, FaPlay, FaStepBackward, FaStepForward, FaTimes } from 'react-icons/fa';
import { Track } from '../types/track';

interface PlayerBarProps {
  track: Track;
  audioRef: React.RefObject<HTMLAudioElement | null>;
  isPlaying: boolean;
  hasError: boolean;
  hasNext: boolean;
  onToggle: () => void;
  onPrevious: () => void;
  onNext: () => void;
  onClose: () => void;
}

function formatTime(seconds: number) {
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}

const focusRing = 'focus:outline-none focus-visible:ring-2 focus-visible:ring-white';
const iconButton = `flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full text-gray-300 hover:text-white transition-colors disabled:opacity-30 disabled:hover:text-gray-300 ${focusRing}`;

export default function PlayerBar({
  track, audioRef, isPlaying, hasError, hasNext, onToggle, onPrevious, onNext, onClose,
}: PlayerBarProps) {
  // Time lives here, not in the context, so ticks don't re-render every play button
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const update = () => {
      setTime(audio.currentTime);
      setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    };
    update();
    const events = ['timeupdate', 'durationchange', 'seeking'];
    events.forEach((event) => audio.addEventListener(event, update));
    return () => events.forEach((event) => audio.removeEventListener(event, update));
  }, [audioRef]);

  const seek = (seconds: number) => {
    if (audioRef.current) audioRef.current.currentTime = seconds;
    setTime(seconds);
  };

  return (
    // Sticky as the last item in the body: stays in view while scrolling, and
    // sits below the footer at the end of the page instead of covering it
    <section
      aria-label="Audio player"
      className="sticky bottom-0 z-40 flex-shrink-0 border-t border-neutral-700 bg-neutral-900 text-white pb-[env(safe-area-inset-bottom)]"
    >
      <div className="mx-auto flex max-w-screen-xl flex-wrap items-center gap-x-3 px-4 pt-2 md:flex-nowrap md:gap-x-6 md:px-8 md:py-3">
        <Link href={`/songs/${track.id}`} className={`flex min-w-0 flex-1 items-center gap-3 rounded md:w-64 md:flex-none ${focusRing}`}>
          <Image src={track.coverImage} alt="" width={48} height={48} className="rounded" />
          <span className="min-w-0">
            <span className="block truncate font-semibold">{track.title}</span>
            <span className="block truncate text-sm text-gray-400">{track.album}</span>
          </span>
        </Link>

        <div className="flex flex-shrink-0 items-center md:gap-1">
          <button type="button" onClick={onPrevious} aria-label="Previous song" className={iconButton}>
            <FaStepBackward />
          </button>
          <button
            type="button"
            onClick={onToggle}
            aria-label={isPlaying ? 'Pause' : 'Play'}
            className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-red-500 hover:bg-red-600 transition-colors ${focusRing}`}
          >
            {isPlaying ? <FaPause /> : <FaPlay className="ml-0.5" />}
          </button>
          <button type="button" onClick={onNext} disabled={!hasNext} aria-label="Next song" className={iconButton}>
            <FaStepForward />
          </button>
        </div>

        {/* Seek bar: its own full-width row on phones */}
        <div className="order-last flex w-full items-center gap-3 text-sm tabular-nums text-gray-400 md:order-none md:w-auto md:flex-1">
          {hasError ? (
            <p role="alert" className="flex h-11 items-center text-red-400">
              This song couldn&apos;t load. Press play to try again.
            </p>
          ) : (
            <>
              <span className="w-10 text-right">{formatTime(time)}</span>
              <input
                type="range"
                min={0}
                max={duration || 1}
                step={1}
                value={Math.min(time, duration || 1)}
                disabled={!duration}
                onChange={(event) => seek(Number(event.target.value))}
                aria-label="Seek"
                aria-valuetext={`${formatTime(time)} of ${formatTime(duration)}`}
                className={`h-11 min-w-0 flex-1 cursor-pointer accent-red-500 [color-scheme:dark] ${focusRing}`}
              />
              <span className="w-10">{duration ? formatTime(duration) : '-:--'}</span>
            </>
          )}
        </div>

        <button type="button" onClick={onClose} aria-label="Close player" className={iconButton}>
          <FaTimes />
        </button>
      </div>
    </section>
  );
}
