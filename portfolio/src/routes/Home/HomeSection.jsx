import { useCallback, useEffect, useRef, useState } from "react";
import "./HomeSectionStyles.css";
import HomeBackgroundVideo from "../../assets/paragliding-compressed.mp4"
import MobileHomeBackgroundVideo from "../../assets/paragliding-mobile.mp4"
import {Link} from "react-router-dom";
import { Typewriter } from "react-simple-typewriter";

const HomeSection = () => {
  const videoRef = useRef(null);
  const [videoNeedsUserPlayback, setVideoNeedsUserPlayback] = useState(false);
  const [videoSource] = useState(() => (
    window.matchMedia("(max-width: 768px)").matches
      ? MobileHomeBackgroundVideo
      : HomeBackgroundVideo
  ));

  const startVideoPlayback = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;

    try {
      await video.play();
      setVideoNeedsUserPlayback(false);
    } catch (error) {
      if (error?.name === "NotAllowedError") {
        setVideoNeedsUserPlayback(true);
        return;
      }

      console.warn("The home background video could not start playback.", error);
    }
  }, []);

  useEffect(() => {
    const retryWhenVisible = () => {
      if (document.visibilityState === "visible") {
        void startVideoPlayback();
      }
    };

    window.addEventListener("pageshow", retryWhenVisible);
    document.addEventListener("visibilitychange", retryWhenVisible);

    return () => {
      window.removeEventListener("pageshow", retryWhenVisible);
      document.removeEventListener("visibilitychange", retryWhenVisible);
    };
  }, [startVideoPlayback]);

  return (
    <div className= "hero"> 
        <div className="mask">
            <video
              ref={videoRef}
              className="intro-video"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              onCanPlay={startVideoPlayback}
              src={videoSource}
            />
        </div>
        <div className ="content">
            <p>Hi, I'm fellow</p>

            <h1>
              <span>
                <span
                  style={{
                    fontFamily: "Red Hat Display",
                    color: "#F3D56",
                    fontWeight: 500,
                    fontSize: "1.3em",
                  }}
                >
                  <Typewriter
                    words={["Software Developer", "Information Technology Student", "Embedded Systems Enthusiast"]}
                    loop={0}
                    cursor
                    cursorStyle="|"
                    typeSpeed={120}
                    deleteSpeed={60}
                    delaySpeed={1200}
                  />
                </span>
              </span>
            </h1>

            <div>
                <Link to="/experience" className="btn btn-dark">Experience</Link>
                <Link to="/about" className="btn btn-light">About Me</Link>
                {videoNeedsUserPlayback && (
                  <button
                    type="button"
                    className="btn btn-dark"
                    onClick={startVideoPlayback}
                  >
                    Play background video
                  </button>
                )}
            </div> 

        </div>
    </div>
  )
}

export default HomeSection