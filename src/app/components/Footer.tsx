'use client'

import React from 'react'
import { FaApple, FaSpotify, FaAmazon, FaYoutube } from 'react-icons/fa';

const platforms = [
  { name: 'Apple Music', url: '/apple-music', icon: FaApple },
  { name: 'Spotify', url: '/spotify', icon: FaSpotify },
  { name: 'Amazon Music', url: '/amazon-music', icon: FaAmazon },
  { name: 'YouTube Music', url: '/youtube-music', icon: FaYoutube },
];

export default function Footer() {
  return (
    <footer className="w-full bg-neutral-900 border-t border-neutral-800 text-sm text-neutral-400">
      {/* Phones: icons on top, text below. Larger screens: one row with icons centered */}
      <div className="mx-auto grid max-w-screen-xl items-center gap-2 px-4 py-5 text-center sm:px-8 lg:grid-cols-3 lg:py-4">
        <div className="flex justify-center lg:order-2">
          {platforms.map((platform) => (
            <a
              key={platform.name}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={platform.name}
              className="flex h-11 w-11 items-center justify-center rounded-lg text-2xl hover:text-white transition-colors duration-300"
            >
              <platform.icon />
            </a>
          ))}
        </div>

        <p className="lg:order-1 lg:text-left">
          © {new Date().getFullYear()} Scott Glorioso. All rights reserved.
        </p>

        <p className="lg:order-3 lg:text-right">
          Website by{" "}
          <a
            href="https://danglorioso.com"
            target="_blank" // Open in new tab
            rel="noopener noreferrer"
            className="text-gray-200 underline underline-offset-2 hover:text-white transition-colors duration-300"
          >
            Dan Glorioso
          </a>
        </p>
      </div>
    </footer>
  );
};
