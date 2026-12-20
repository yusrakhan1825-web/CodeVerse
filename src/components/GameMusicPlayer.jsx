
import { useState } from "react";
import {
  Music2,
  Play,
  Radio,
  Link,
  CheckCircle2
} from "lucide-react";
import "./GameMusicPlayer.css";

const songs = [
  {
    id: "unstoppable",
    title: "Unstoppable",
    artist: "The Score",
    videoId: "_PBlykN4KIY",
    color: "purple"
  },
  {
    id: "warriors",
    title: "Warriors",
    artist: "Imagine Dragons",
    videoId: "wPQEeBAXou0",
    color: "cyan"
  },
  {
    id: "thunderstruck",
    title: "Thunderstruck",
    artist: "AC/DC",
    videoId: "v2AC41dglnM",
    color: "orange"
  }
];

export default function GameMusicPlayer({
  selectedSong = 0,
  setSelectedSong = () => {}
}) {
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [customVideo, setCustomVideo] = useState(null);
  const [urlError, setUrlError] = useState("");

  const currentSong = songs[selectedSong] || songs[0];
  const activeVideo = customVideo || currentSong;

  const loadYouTubeVideo = (e) => {
    e.preventDefault();
    setUrlError("");

    try {
      const parsedUrl = new URL(youtubeUrl.trim());
      const hostname = parsedUrl.hostname.replace(/^www\./, "");

      let videoId = "";

      if (hostname === "youtu.be") {
        videoId = parsedUrl.pathname.split("/")[1];
      } else if (
        ["youtube.com", "m.youtube.com", "youtube-nocookie.com"].includes(hostname)
      ) {
        videoId =
          parsedUrl.searchParams.get("v") ||
          parsedUrl.pathname.match(/\/(?:embed|shorts|live)\/([^/?]+)/)?.[1];
      }

      if (!videoId || !/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
        setUrlError("Please enter a valid YouTube video URL.");
        return;
      }

      setCustomVideo({
        id: videoId,
        title: "Custom YouTube Video"
      });

    } catch {
      setUrlError("Invalid URL. Please paste a YouTube link.");
    }
  };

  const selectFeaturedSong = (index) => {
    setCustomVideo(null);
    setUrlError("");
    setSelectedSong(index);
  };

  return (
    <div className="cv-sidebar-music">

      {/* YOUTUBE PLAYER */}
      <div className="cv-sm-video">
        <iframe
          key={activeVideo.id || activeVideo.videoId}
          src={`https://www.youtube-nocookie.com/embed/${
            customVideo ? customVideo.id : currentSong.videoId
          }?autoplay=1&controls=1&rel=0`}
          title="CODEVERSE Music Player"
          allow="autoplay; encrypted-media; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>

      {/* HEADING */}
      <div className="cv-sm-heading">
        <div className="cv-sm-heading-icon">
          <Music2 size={17} />
        </div>

        <div>
          <strong>CODEVERSE MUSIC</strong>
          <span>Your gaming soundtrack</span>
        </div>

        <Radio size={17} className="cv-sm-radio" />
      </div>

      {/* CUSTOM YOUTUBE URL */}
      <div className="cv-sm-section-title">
        PUT YOUTUBE URL HERE
      </div>

      <form className="cv-sm-search" onSubmit={loadYouTubeVideo}>
        <Link size={16} />

        <input
          type="url"
          placeholder="Paste YouTube video URL..."
          value={youtubeUrl}
          onChange={(e) => setYoutubeUrl(e.target.value)}
        />

        <button type="submit" aria-label="Load YouTube video">
          <Play size={15} />
        </button>
      </form>

      {urlError && (
        <p style={{ color: "#ff7777", fontSize: "11px", margin: "7px 0" }}>
          {urlError}
        </p>
      )}

      {customVideo && (
        <p style={{ color: "#a78bfa", fontSize: "11px", margin: "7px 0" }}>
          <CheckCircle2
            size={12}
            style={{ display: "inline", verticalAlign: "middle", marginRight: "5px" }}
          />
          Custom video loaded successfully!
        </p>
      )}

      {/* FEATURED SONGS */}
      <div className="cv-sm-section-title">
        FEATURED SONGS
      </div>

      <div className="cv-sm-track-list">
        {songs.map((song, index) => {
          const active = !customVideo && selectedSong === index;

          return (
            <button
              key={song.id}
              type="button"
              className={`cv-sm-track ${active ? "active" : ""} ${song.color}`}
              onClick={() => selectFeaturedSong(index)}
            >
              <span className="cv-sm-track-number">
                {active ? <Radio size={15} /> : `0${index + 1}`}
              </span>

              <span className="cv-sm-track-info">
                <strong>{song.title}</strong>
                <small>{song.artist}</small>
              </span>

              <span className="cv-sm-track-action">
                <Play size={16} />
              </span>
            </button>
          );
        })}
      </div>

      {/* FOOTER */}
      <div className="cv-sm-footer">
        <span>
          <span className="cv-sm-live-dot" />
          MUSIC STATION
        </span>

        <span>CODEVERSE</span>
      </div>

    </div>
  );
}
