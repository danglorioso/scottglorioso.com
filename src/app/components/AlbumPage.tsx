import React from "react";
import Image from "next/image";
import { Album } from "../types/album";
import Link from "next/link";
import PlayButton from "./PlayButton";

// Define the prop type for the AlbumPage component
interface AlbumPageProps {
  album: Album;
}

const AlbumPage: React.FC<AlbumPageProps> = ({ album }) => {
  const queue = album.tracks.map((track) => track.id);

  return (
    <div className="bg-black text-white px-4 sm:px-8 py-8 sm:py-12 max-w-screen-xl mx-auto min-h-screen">
      <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-start">
        
        {/* Album Cover */}
        <div className="flex-shrink-0 w-full md:w-1/3">
          <Image
            src={album.coverImage}
            alt={`${album.title} album cover`}
            width={400}
            height={400}
            className="w-full rounded-lg shadow-lg"
          />

          {/* Streaming Links */}
          <div className="mt-6 grid grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-3">
            {album.streamingLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-neutral-800 hover:bg-neutral-700 transition p-3 rounded-lg hover:scale-105 last:odd:col-span-2 md:last:odd:col-span-1 lg:last:odd:col-span-2"
              >
                <link.icon className="text-2xl flex-shrink-0 text-red-500" />
                <span className="text-sm xl:text-base text-gray-300 font-medium">{link.name}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Album Details */}
        <div className="flex-1 w-full">
          <h1 className="text-4xl sm:text-5xl font-bold text-red-500 mb-3">{album.title}</h1>
          <h2 className="text-2xl font-semibold mb-2">{album.artist}</h2>
          {album.description && (
            <p className="text-lg text-gray-400 my-6">{album.description}</p>
          )}
          <p className="text-sm text-neutral-400 mb-8">Released: {album.releaseDate}</p>

          {/* Track List */}
          <div>
            <h3 className="text-2xl font-semibold text-white mb-4">Track List</h3>
            <ul className="space-y-3">
              {album.tracks.map((track, index) => (
                <li key={track.id} className="flex items-center bg-neutral-800 pl-4 rounded-lg hover:bg-neutral-700 transition">
                  <PlayButton songId={track.id} title={track.title} queue={queue} />
                  <Link href={`/songs/${track.id}`} className="block flex-1 min-w-0">
                    <div className="flex justify-between items-center gap-4 px-4 py-5">
                      <div className="flex items-center space-x-4">
                        <span className="text-sm text-neutral-400">{index + 1}.</span>
                        <span className="text-lg text-gray-300">{track.title}</span>
                      </div>
                      <span className="flex-shrink-0 text-gray-400">
                        View<span className="hidden sm:inline"> Song</span>
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlbumPage;
