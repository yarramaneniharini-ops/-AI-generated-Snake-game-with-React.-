export interface Track {
  id: string;
  title: string;
  artist: string;
  url: string;
  coverUrl: string;
}

export const PLAYLIST: Track[] = [
  {
    id: '1',
    title: 'Cyber Pulse',
    artist: 'AI-G3000',
    url: 'https://cdn.pixabay.com/audio/2022/02/22/audio_d0c6ff1101.mp3', // Synthwave
    coverUrl: 'https://api.dicebear.com/7.x/shapes/svg?seed=cyber1&backgroundColor=00f3ff'
  },
  {
    id: '2',
    title: 'Neon Drift',
    artist: 'Neural Beats',
    url: 'https://cdn.pixabay.com/audio/2021/11/24/audio_83015f8a0a.mp3', // Lo-fi Cyber
    coverUrl: 'https://api.dicebear.com/7.x/shapes/svg?seed=neon2&backgroundColor=ff00ff'
  },
  {
    id: '3',
    title: 'Midnight Grid',
    artist: 'Synth Flow',
    url: 'https://cdn.pixabay.com/audio/2021/11/24/audio_3231459a93.mp3', // Midnight
    coverUrl: 'https://api.dicebear.com/7.x/shapes/svg?seed=grid3&backgroundColor=39ff14'
  }
];

export interface Point {
  x: number;
  y: number;
}
