
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function Intro({ onComplete }) {
  const [started, setStarted] = useState(false);
  const [touchStart, setTouchStart] = useState(null);

  const startExperience = () => {
    if (!started) setStarted(true);
  };

  const handleTouchStart = (e) => {
    setTouchStart(e.touches[0].clientY);
  };

  const handleTouchEnd = (e) => {
    if (touchStart === null) return;

    const distance = touchStart - e.changedTouches[0].clientY;

    if (distance > 45) {
      startExperience();
    }

    setTouchStart(null);
  };

  return (
    <AnimatePresence>
      {!started || started ? (
        <motion.section
          className="intro-overlay"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onWheel={(e) => {
            if (e.deltaY > 0) startExperience();
          }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onKeyDown={(e) => {
            if (e.key === "ArrowUp" || e.key === "Enter") {
              startExperience();
            }
          }}
          tabIndex={0}
        >
          <motion.div
            className="intro-phone"
            initial={{
              width: 280,
              height: 570,
              borderRadius: 34,
            }}
            animate={
              started
                ? {
                    width: "100vw",
                    height: "100dvh",
                    borderRadius: 0,
                    transition: {
                      duration: 1.15,
                      ease: [0.76, 0, 0.24, 1],
                    },
                  }
                : {
                    width: 280,
                    height: 570,
                    borderRadius: 34,
                  }
            }
            onAnimationComplete={() => {
              if (started) onComplete();
            }}
          >
            <div className="intro-screen">
              <div className="phone-top">
                <div className="phone-speaker" />
              </div>

              <div className="intro-content">
                <motion.p
                  className="intro-eyebrow"
                  animate={{ opacity: started ? 0 : 1 }}
                >
                  INDEPENDENT CREATIVE STUDIO
                </motion.p>

                <motion.h1
                  className="intro-logo"
                  animate={
                    started
                      ? { scale: 1.2, letterSpacing: "-0.09em" }
                      : { scale: 1, letterSpacing: "-0.07em" }
                  }
                  transition={{ duration: 0.7 }}
                >
                  STORE<span>.</span>
                </motion.h1>

                <motion.p
                  className="intro-description"
                  animate={{ opacity: started ? 0 : 1 }}
                >
                  Ideas deserve<br />better spaces.
                </motion.p>

                <motion.button
                  className="swipe-button"
                  onClick={startExperience}
                  animate={
                    started
                      ? { opacity: 0, y: -30 }
                      : { opacity: 1, y: [0, -7, 0] }
                  }
                  transition={
                    started
                      ? { duration: 0.3 }
                      : { duration: 1.5, repeat: Infinity }
                  }
                >
                  SWIPE UP <span>↑</span>
                </motion.button>
              </div>

              <motion.div
                className="intro-footer"
                animate={{ opacity: started ? 0 : 1 }}
              >
                <span>EST. 2026</span>
                <span>CREATIVE DIGITAL STUDIO</span>
              </motion.div>
            </div>
          </motion.div>

          {!started && (
            <button
              className="intro-skip"
              onClick={startExperience}
            >
              SKIP INTRO
            </button>
          )}
        </motion.section>
      ) : null}
    </AnimatePresence>
  );
}
