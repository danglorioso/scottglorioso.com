// Slim, serializable version of a Song: just what the audio player needs.
// Keeps lyrics, credits and icon components out of the client bundle.
export interface Track {
  id: string;
  title: string;
  album: string;
  artist: string;
  coverImage: string;
  audioFile: string;
}
