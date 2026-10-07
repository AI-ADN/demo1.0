import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { AnimatePresence, motion, useInView, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { Pause, Play } from "@phosphor-icons/react";
import { useLanguage } from "../i18n/LanguageContext";
import { usePageVisible } from "../hooks/usePageVisible";
import { track } from "../utils/analytics";

const VIDEO_SRC = "/hero.mp4";
const POSTER_START = "/hero-poster-start.jpg";
const POSTER_END = "/hero-poster-end.jpg";
/** Seconds into the clip where the service icons light up and connect. */
const CONNECTED_AT = 3.6;
/** How long the final, connected frame is held before the loop fades to black. */
const HOLD_MS = 2600;
const FADE_MS = 600;
const AUTOPLAY_DELAY_MS = 1800;
const MAX_TILT_DEG = 5;

interface HeroVideoProps {
  onConnectedChange?: (connected: boolean) => void;
}

/**
 * The clip assembles glass panels into the four services. It plays once, holds the
 * connected frame, fades to black and restarts — so the loop never visibly jumps.
 */
export function HeroVideo({ onConnectedChange }: HeroVideoProps) {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const inView = useInView(frameRef, { amount: 0.3 });
  const pageVisible = usePageVisible();

  const [ready, setReady] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [blackout, setBlackout] = useState(false);
  const [holding, setHolding] = useState(false);
  const hasTrackedPlay = useRef(false);

  const autoplay = !reduceMotion;
  const shouldPlay = (autoplay || hasTrackedPlay.current) && ready && inView && pageVisible && !userPaused && !holding;

  useEffect(() => {
    if (!autoplay) return;
    const id = window.setTimeout(() => setReady(true), AUTOPLAY_DELAY_MS);
    return () => window.clearTimeout(id);
  }, [autoplay]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (shouldPlay) {
      video.play().catch(() => setUserPaused(true));
    } else {
      video.pause();
    }
  }, [shouldPlay]);

  useEffect(() => {
    if (!holding || userPaused || !autoplay) return;
    const fade = window.setTimeout(() => setBlackout(true), HOLD_MS);
    const restart = window.setTimeout(() => {
      const video = videoRef.current;
      if (video) video.currentTime = 0;
      onConnectedChange?.(false);
      setHolding(false);
      setBlackout(false);
    }, HOLD_MS + FADE_MS);
    return () => {
      window.clearTimeout(fade);
      window.clearTimeout(restart);
    };
  }, [holding, userPaused, autoplay, onConnectedChange]);

  const handleTimeUpdate = useCallback(() => {
    const video = videoRef.current;
    if (video) onConnectedChange?.(video.currentTime >= CONNECTED_AT);
  }, [onConnectedChange]);

  const togglePlayback = () => {
    if (!hasTrackedPlay.current) {
      hasTrackedPlay.current = true;
      track("video_played", { location: "hero" });
    }
    if (holding) {
      const video = videoRef.current;
      if (video) video.currentTime = 0;
      onConnectedChange?.(false);
      setHolding(false);
      setBlackout(false);
    }
    setReady(true);
    setUserPaused(playing);
  };

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 120, damping: 18 });
  const rotateY = useSpring(tiltY, { stiffness: 120, damping: 18 });

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    tiltY.set(x * MAX_TILT_DEG * 2);
    tiltX.set(-y * MAX_TILT_DEG * 2);
  };

  const resetTilt = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <div
      className="relative rounded-[18px] shadow-[0_40px_120px_-30px_rgb(0_0_0/0.9)] [perspective:1400px] sm:rounded-[22px]"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
    >
      {/* clip-path instead of overflow-hidden: Chrome drops hit-testing on the children otherwise. */}
      <motion.div
        ref={frameRef}
        style={{ rotateX, rotateY }}
        className="relative isolate aspect-[16/10] w-full rounded-[18px] border border-white/20 bg-ink-900 shadow-[inset_0_1px_0_rgb(255_255_255/0.15)] [clip-path:inset(0_round_18px)] sm:aspect-[21/8] sm:rounded-[22px] sm:[clip-path:inset(0_round_22px)]"
      >
        <video
          ref={videoRef}
          className="absolute inset-0 size-full object-cover"
          src={VIDEO_SRC}
          poster={reduceMotion ? POSTER_END : POSTER_START}
          muted
          playsInline
          preload={reduceMotion ? "none" : "auto"}
          aria-label={t.hero.video.label}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={handleTimeUpdate}
          onEnded={() => {
            onConnectedChange?.(true);
            setHolding(true);
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_45%,transparent_55%,rgb(0_0_0/0.55))]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent"
        />

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-black"
          initial={false}
          animate={{ opacity: blackout ? 1 : 0 }}
          transition={{ duration: FADE_MS / 1000, ease: "easeInOut" }}
        />

        <AnimatePresence>
          {!playing && !blackout && !(holding && autoplay && !userPaused) && (
            <motion.button
              key="play"
              type="button"
              onClick={togglePlayback}
              aria-label={t.hero.video.play}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.25, filter: "blur(6px)" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="group absolute top-1/2 left-1/2 z-10 -mt-8 -ml-8 inline-flex size-16 items-center justify-center rounded-full border border-white/50 bg-white/5 text-white backdrop-blur-md transition-colors hover:bg-white/15"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-white/30 motion-safe:animate-ping motion-safe:[animation-duration:2.4s]"
              />
              <Play size={22} weight="fill" aria-hidden="true" className="translate-x-0.5" />
            </motion.button>
          )}
        </AnimatePresence>

        {playing && (
          <button
            type="button"
            onClick={togglePlayback}
            aria-label={t.hero.video.pause}
            className="absolute right-3 bottom-3 z-10 inline-flex size-10 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white/85 backdrop-blur transition-colors hover:bg-black/70 hover:text-white"
          >
            <Pause size={14} weight="fill" aria-hidden="true" />
          </button>
        )}
      </motion.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 left-1/2 -z-10 h-20 w-[85%] -translate-x-1/2 rounded-[50%] bg-white/15 blur-3xl"
      />
    </div>
  );
}
