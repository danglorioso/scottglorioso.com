	import Link from "next/link";
	import Image from "next/image";
	import allSongData from "../data/allSongData";
	import PlayButton from "./PlayButton";

	interface AllSongsProps {
		latest?: number; // Show only this many of the newest songs, with a link to the full list
	}

	export default function AllSongs({ latest }: AllSongsProps) {
	// Newest release first (songs on the same release keep track order), or alphabetically by title
	const songs = Object.entries(allSongData).sort((a, b) =>
		latest
			? new Date(b[1].releaseDate).getTime() - new Date(a[1].releaseDate).getTime()
			: a[1].title.localeCompare(b[1].title)
	);
	const queue = songs.map(([songKey]) => songKey);
	const Heading = latest ? "h2" : "h1";

	return (
		<div>
			<Heading className="text-3xl sm:text-4xl font-bold text-red-500 mb-6 sm:mb-8 text-center">
				{latest ? "Latest Songs" : "All Songs"}
			</Heading>
		
			<div className="space-y-3">
				{/* Iterate over each song to display */}
				{songs.slice(0, latest).map(([songKey, song]) => (
					<div
					key={songKey} // Use the song key for the key prop
					className="flex items-center gap-3 sm:gap-4 p-3 sm:px-4 bg-neutral-900 rounded-xl shadow-lg"
					>
					{/* Link to Full Song Page via Album Cover */}
					<Link href={`/songs/${songKey}`} className="flex-shrink-0">
						<Image
						src={song.coverImage}
						alt={`${song.title} Album Cover`}
						width={64}
						height={64}
						className="rounded-md"
						/>
					</Link>

					<PlayButton songId={songKey} title={song.title} queue={queue} />

					{/* Song Info */}
					<div className="flex-1 min-w-0">
					<Link href={`/songs/${songKey}`} className="block">
						<h3 className="text-lg sm:text-xl font-bold leading-snug">{song.title}</h3>
						<p className="text-sm sm:text-base text-gray-400">{song.album}</p>
					</Link>
					{/* Phones: text link here, since a button would squeeze the title */}
					<Link href={`/songs/${songKey}`} className="sm:hidden inline-block py-1 text-sm text-gray-300 underline underline-offset-2">
						Lyrics & Credits
					</Link>
					</div>

					{/* Button for Full Song Page */}
					<Link
					href={`/songs/${songKey}`}
					className="hidden sm:block flex-shrink-0 bg-neutral-800 hover:bg-neutral-700 text-gray-200 py-2 px-5 rounded-lg transition duration-300"
					>
						Lyrics & Credits
					</Link>
					</div>
				))}
		</div>

		{latest && (
			<div className="mt-8 text-center">
				<Link
				href="/songs"
				className="inline-block bg-neutral-800 hover:bg-neutral-700 text-white font-semibold py-3 px-8 rounded-lg transition duration-300"
				>
					View all {songs.length} songs
				</Link>
			</div>
		)}
	</div>
	);
	}
