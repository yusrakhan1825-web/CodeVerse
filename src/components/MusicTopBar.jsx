
import { Music2, SkipBack, SkipForward } from "lucide-react";

const songs = [
  { title: "Unstoppable", artist: "The Score" },
  { title: "Warriors", artist: "Imagine Dragons" },
  { title: "Thunderstruck", artist: "AC/DC" }
];

export default function MusicTopBar({
  selectedSong,
  setSelectedSong
}) {
  const currentSong = songs[selectedSong] || songs[0];

  const previousSong = () => {
    setSelectedSong((prev) => (prev - 1 + songs.length) % songs.length);
  };

  const nextSong = () => {
    setSelectedSong((prev) => (prev + 1) % songs.length);
  };

  return (
    <div className="music-topbar">
      <div className="music-topbar-icon">
        <Music2 size={17} />
      </div>

      <div className="music-topbar-info">
        <strong>{currentSong.title}</strong>
        <span>{currentSong.artist}</span>
      </div>

      <div className="music-topbar-controls">
        <button onClick={previousSong} title="Previous song">
          <SkipBack size={15} />
        </button>

        <button onClick={nextSong} title="Next song">
          <SkipForward size={15} />
        </button>
      </div>
    </div>
  );
}
