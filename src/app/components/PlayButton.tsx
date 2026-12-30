'use client';

import React from 'react';
import { FaPause, FaPlay } from 'react-icons/fa';
import { usePlayer } from './PlayerProvider';

interface PlayButtonProps {
  songId: string;
  title: string;
  queue: string[]; // Song IDs that previous/next step through
  showLabel?: boolean; // Show "Play"/"Pause" text beside the icon
}

export default function PlayButton({ songId, title, queue, showLabel = false }: PlayButtonProps) {
  const { current, isPlaying, toggle } = usePlayer();
  const isActive = current?.id === songId && isPlaying;
  const action = isActive ? 'Pause' : 'Play';

  return (
    <button
      type="button"
      onClick={() => toggle(songId, queue)}
      aria-label={`${action} ${title}`}
      className={`flex h-12 flex-shrink-0 items-center justify-center gap-3 rounded-full bg-red-500 text-white hover:bg-red-600 transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${showLabel ? 'px-8 text-lg font-semibold' : 'w-12'}`}
    >
      {isActive ? <FaPause /> : <FaPlay className={showLabel ? '' : 'ml-0.5'} />}
      {showLabel && action}
    </button>
  );
}
