import { useCallback, useEffect, useRef, useState } from "react";
import "./HomeSectionStyles.css";
import HomeBackgroundVideo from "../../assets/paragliding-compressed.mp4"
import MobileHomeBackgroundVideo from "../../assets/paragliding-mobile.mp4"
import {Link} from "react-router-dom";
import { Typewriter } from "react-simple-typewriter";

const HomeSection = () => {
  const videoRef = useRef(null);
  const playbackAttemptRef = useRef(false);
  const retryCountRef = useRef(0);
  const retryTimeoutRef = useRef(null);
  const [videoSource] = useState(() => (
    window.matchMedia("(max-width: 768px)").matches
      ? MobileHomeBackgroundVideo
      : HomeBackgroundVideo
  ));

  const startVideoPlayback = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;

    if (retryTimeoutRef.current !== null) {
      window.clearTimeout(retryTimeoutRef.current);
      retryTimeoutRef.current = null;
    }

    if (!video.paused || playbackAttemptRef.current) return;

    video.muted = true;
    playbackAttemptRef.current = true;

    try {
      await video.play();
      retryCountRef.current = 0;
    } catch (error) {
      if (retryTimeoutRef.current !== null) return;

      if (retryCountRef.current < 3) {
        retryCountRef.current += 1;
        retryTimeoutRef.current = window.setTimeout(() => {
          retryTimeoutRef.current = null;
          void startVideoPlayback();
        }, retryCountRef.current * 1000);
        return;
      }

      console.warn("The home background video could not start playback.", error);
    } finally {
      playbackAttemptRef.current = false;
    }
  }, []);

  useEffect(() => {
    const retryWhenVisible = () => {
      if (document.visibilityState === "visible") {
        retryCountRef.current = 0;
        void startVideoPlayback();
      }
    };

    window.addEventListener("pageshow", retryWhenVisible);
    document.addEventListener("visibilitychange", retryWhenVisible);

    return () => {
      window.removeEventListener("pageshow", retryWhenVisible);
      document.removeEventListener("visibilitychange", retryWhenVisible);
      if (retryTimeoutRef.current !== null) {
        window.clearTimeout(retryTimeoutRef.current);
      }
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
            </div> 

        </div>
    </div>
  )
}

export default HomeSection