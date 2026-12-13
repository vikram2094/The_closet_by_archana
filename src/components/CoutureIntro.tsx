import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import './CoutureIntro.css';

export interface CoutureIntroProps {
  /** Called once the intro has finished transitioning out. */
  onComplete: () => void;
}

/**
 * Full-screen luxury couture loading animation powered by the imported
 * brand reveal video, with flicker-free real-time background keying onto
 * canvas, #F8F4EC background, audio toggle, skip, and reduced-motion support.
 */
export const CoutureIntro: React.FC<CoutureIntroProps> = ({ onComplete }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const overlayRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const brandCopyRef = useRef<HTMLDivElement>(null);
  const isClosingRef = useRef(false);

  const finishIntro = () => {
    if (isClosingRef.current) return;
    isClosingRef.current = true;

    if (!overlayRef.current) {
      setIsVisible(false);
      onComplete();
      return;
    }

    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.35,
      ease: 'power2.out',
      onComplete: () => {
        setIsVisible(false);
        onComplete();
      },
    });
  };

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && video.paused) {
      void video.play().catch(() => {});
    }
  };

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      if (brandCopyRef.current) {
        gsap.set(brandCopyRef.current, { opacity: 1, y: 0 });
      }
      const timer = window.setTimeout(() => {
        finishIntro();
      }, 1400);
      return () => window.clearTimeout(timer);
    }

    const video = videoRef.current;
    const canvas = canvasRef.current;
    let rafId = 0;
    let lastTime = -1;
    let ctx: CanvasRenderingContext2D | null = null;

    const renderKeyedFrame = () => {
      if (video && canvas && video.readyState >= 2) {
        const vw = video.videoWidth;
        const vh = video.videoHeight;
        if (vw > 0 && vh > 0 && video.currentTime !== lastTime) {
          lastTime = video.currentTime;
          if (canvas.width !== vw || canvas.height !== vh) {
            canvas.width = vw;
            canvas.height = vh;
            ctx = canvas.getContext('2d', { willReadFrequently: true });
          } else if (!ctx) {
            ctx = canvas.getContext('2d', { willReadFrequently: true });
          }

          if (ctx) {
            ctx.drawImage(video, 0, 0, vw, vh);
            const frame = ctx.getImageData(0, 0, vw, vh);
            const d = frame.data;

            for (let i = 0; i < d.length; i += 4) {
              const r = d[i];
              const g = d[i + 1];
              const b = d[i + 2];
              const lum = (r * 77 + g * 150 + b * 29) >> 8;
              const maxC = r > g ? (r > b ? r : b) : (g > b ? g : b);
              const minC = r < g ? (r < b ? r : b) : (g < b ? g : b);
              const sat = maxC - minC;

              // Protect subtle pink/gold highlights while removing neutral cream paper
              const lumDiff = lum < 214 ? 214 - lum : 0;
              const satDiff = sat > 16 ? sat - 16 : 0;
              const score = lumDiff * 1.35 + satDiff * 2.1;

              if (score <= 8) {
                d[i + 3] = 0;
              } else if (score < 42) {
                d[i + 3] = ((score - 8) * 255) / 34;
              }
            }
            ctx.putImageData(frame, 0, 0);
          }
        }
      }

      if (!isClosingRef.current) {
        rafId = window.requestAnimationFrame(renderKeyedFrame);
      }
    };

    if (video) {
      video.muted = true;
      video.currentTime = 0;
      video.playbackRate = 1.15;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            rafId = window.requestAnimationFrame(renderKeyedFrame);
          })
          .catch(() => {
            window.setTimeout(() => finishIntro(), 1200);
          });
      } else {
        rafId = window.requestAnimationFrame(renderKeyedFrame);
      }
    }

    // Smoothly reveal brand name & status via GSAP (no React re-render mid-playback)
    const brandTween = brandCopyRef.current
      ? gsap.fromTo(
          brandCopyRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.9, delay: 4.6, ease: 'power2.out' }
        )
      : null;

    // Safety fallback in case video stalls or fails to fire onEnded
    const fallbackTimer = window.setTimeout(() => {
      finishIntro();
    }, 10500);

    return () => {
      window.cancelAnimationFrame(rafId);
      brandTween?.kill();
      window.clearTimeout(fallbackTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!isVisible) return null;

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <div
      ref={overlayRef}
      className="couture-intro-overlay"
      role="status"
      aria-label="Loading THE CLOSET BY ARCHANA"
    >
      <div className="couture-video-stage">
        {prefersReducedMotion ? (
          <img
            src="/logo-layers/logo-exact-transparent.png"
            alt="THE CLOSET BY ARCHANA"
            className="couture-reduced-logo"
          />
        ) : (
          <>
            <video
              ref={videoRef}
              className="couture-hidden-video"
              src="/intro-video.mp4"
              autoPlay
              muted={isMuted}
              playsInline
              preload="auto"
              onEnded={finishIntro}
              onError={finishIntro}
            />
            <canvas ref={canvasRef} className="couture-intro-canvas" />
          </>
        )}
      </div>

      <div ref={brandCopyRef} className="couture-brand-copy">
        <h1 className="couture-brand-title">THE CLOSET</h1>
        <p className="couture-brand-subtitle">BY ARCHANA</p>
        <p className="couture-loading-status">
          Bespoke bridal couture &amp; timeless hand-embroidered silhouettes.
        </p>
      </div>

      <div className="couture-controls">
        {!prefersReducedMotion && (
          <button
            type="button"
            className="couture-control-btn"
            onClick={toggleSound}
            aria-label={isMuted ? 'Unmute intro music' : 'Mute intro music'}
          >
            {isMuted ? 'Sound On' : 'Mute'}
          </button>
        )}
        <button
          type="button"
          className="couture-control-btn"
          onClick={finishIntro}
          aria-label="Skip intro animation"
        >
          Skip
        </button>
      </div>
    </div>
  );
};
