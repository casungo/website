export interface Artist {
  name: string;
  url: string;
}

export interface Track {
  name: string;
  artists: Artist[];
  albumArt: string;
  url: string;
  playedAt: string;
}

export interface NowPlayingData {
  IsUserListeningToSomething: boolean;
  NowPlayingArtists?: Artist[];
  NowPlayingAlbum?: string;
  NowPlayingAlbumArt?: string;
  NowPlayingAlbumUrl?: string;
  NowPlayingName?: string;
  NowPlayingUrl?: string;
  NowPlayingDuration?: number;
  NowPlayingProgress?: number;
  recentTracks?: Track[];
  error?: string;
  [key: string]: unknown;
}
