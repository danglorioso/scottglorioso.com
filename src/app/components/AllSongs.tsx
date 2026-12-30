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
			<Heading className="text-4xl font-bold text-red-500 mb-8 text-center">
				{latest ? "Latest Songs" : "All Songs"}
			</Heading>
		
			<div className="space-y-8">
				{/* Iterate over each song to display */}
				{songs.slice(0, latest).map(([songKey, song]) => (
					<div
					key={songKey} // Use the song key for the key prop
					className="flex flex-col sm:flex-row items-center gap-4 p-4 bg-neutral-900 rounded-xl shadow-lg"
					>
					{/* Link to Full Song Page via Album Cover */}
					<Link href={`/songs/${songKey}`}>
						<Image
						src={song.coverImage}
						alt={`${song.title} Album Cover`}
						width={175}
						height={175}
						className="rounded-lg shadow-lg"
						/>
					</Link>

					<PlayButton songId={songKey} title={song.title} queue={queue} />

					{/* Song Info */}
					<div className="flex-1 w-full flex flex-col items-center sm:items-start text-center sm:text-left">
					<Link href={`/songs/${songKey}`}>
						<h3 className="text-2xl font-bold">{song.title}</h3>
						<p className="text-lg text-gray-400">{song.album}</p>
					</Link>
					</div>

					{/* Button for Full Song Page */}
					<Link href={`/songs/${songKey}`}>
						<button className="bg-red-500 text-white py-2 px-6 rounded-lg hover:bg-red-600 focus:outline-none transition duration-300 ease-in-out">
			        		Lyrics & Credits
						</button>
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
