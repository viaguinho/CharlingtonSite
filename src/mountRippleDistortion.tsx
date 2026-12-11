import { StrictMode, useRef, useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import RippleDistortion from './components/ui/RippleDistortion';

function CombinedRipples({ videoSrc }: { videoSrc: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    setVideoReady(true);
    video.playbackRate = 0.5;
    // React only sets `muted` as a property; some browsers need the attribute too to allow autoplay.
    video.defaultMuted = true;
    video.setAttribute('muted', '');
    const tryPlay = () => {
      if (video.paused) video.play().catch(() => {});
    };
    tryPlay();
    // Browsers may pause a muted autoplay video they judge not visible: start it again when the card shows.
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) tryPlay();
    });
    io.observe(video);
    const onVisible = () => { if (!document.hidden) tryPlay(); };
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('pointerdown', tryPlay, { passive: true });
    video.addEventListener('pause', tryPlay);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('pointerdown', tryPlay);
      video.removeEventListener('pause', tryPlay);
    };
  }, []);

  return (
    // No outer click-ripple wrapper: in browsers with HTML-in-canvas (Chrome 14x+) it redraws its children
    // through a canvas, which turns the video and its WebGL canvas black. RippleDistortion has its own ripple.
    <>
      <div style={{ position: 'relative', width: '100%', height: '100%' }}>
        <video 
          ref={videoRef}
          src={videoSrc} 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="comunidade-video"
          style={{ opacity: 0.01, position: 'absolute', inset: 0 }}
          onPlay={(e) => {
            e.currentTarget.playbackRate = 0.5;
          }}
        />
        {videoReady && (
          <RippleDistortion 
            videoElement={videoRef.current!}
            brushSize={120}
            strength={0.2}
            swirl={1}
            rings={4}
            spread={5}
            fade={3}
            spacing={15}
            dispersion={0.05}
            glint={0.5}
            tint="#0071e3"
            tintAmount={0.05}
            highlightColor="#ffffff"
            grayscale={false}
            trigger="hover"
            quality="high"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 1 }}
          />
        )}
      </div>
    </>
  );
}

const initRippleCard = () => {
  const communityMediaContainers = document.querySelectorAll('.comunidade-card .comunidade-media');

  communityMediaContainers.forEach(container => {
    const video = container.querySelector('video') as HTMLVideoElement;
    if (video && video.src.toLowerCase().includes('peixes')) {
      const actualSrc = video.src;
      
      // Clear the container
      container.innerHTML = '';
      
      // Ensure container has relative position to contain the absolute wrapper
      (container as HTMLElement).style.position = 'relative';

      createRoot(container).render(
        <StrictMode>
          <CombinedRipples videoSrc={actualSrc} />
        </StrictMode>
      );
    }
  });
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initRippleCard);
} else {
  initRippleCard();
}
