
import { useEffect, useRef, useState } from "react";
import "./HeroVideoCarousel.css";

const videos = [
  `${import.meta.env.BASE_URL}hero3.mp4`,
  `${import.meta.env.BASE_URL}hero2.mp4`,
  `${import.meta.env.BASE_URL}hero1.mp4`,
];

export default function HeroVideoCarousel() {
  const [active, setActive] = useState(0);
  const videoRefs = useRef([]);

  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;

      if (index === active) {
        video.currentTime = 0;
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [active]);

  const handleVideoEnd = () => {
    setActive((prev) => (prev + 1) % videos.length);
  };

  return (
    <div className="hero-carousel">
      <div className="carousel-orbit"></div>

      {videos.map((src, index) => {
        const position = (index - active + videos.length) % videos.length;

        return (
          <div
            className={`carousel-card ${
              position === 0
                ? "card-center"
                : position === 1
                ? "card-right"
                : "card-left"
            }`}
            key={src}
          >
            <video
              ref={(el) => (videoRefs.current[index] = el)}
              src={src}
              muted
              playsInline
              preload="auto"
              onEnded={position === 0 ? handleVideoEnd : undefined}
            />

            <div className="video-glow"></div>
          </div>
        );
      })}

      <div className="carousel-indicators">
        {videos.map((_, index) => (
          <span
            key={index}
            className={active === index ? "active-dot" : ""}
          />
        ))}
      </div>
    </div>
  );
}
