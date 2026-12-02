import { useEffect, useRef, useState } from "react";
import { Play, RefreshCw } from "lucide-react";

export default function HlsPlayer({
  src,
  title,
}: {
  src: string;
  title: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [needsGesture, setNeedsGesture] = useState(false);
  const [failed, setFailed] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    let destroyed = false;
    let hls: { destroy: () => void; startLoad: (n?: number) => void } | undefined;
    const playSrc = `${window.location.origin}/hls?u=${encodeURIComponent(src)}`;
    setNeedsGesture(false);
    setFailed(false);

    const tryPlay = () => {
      if (destroyed) return;
      video.muted = true;
      const p = video.play();
      if (p && typeof p.then === "function") {
        void p
          .then(() => {
            if (!destroyed) setNeedsGesture(false);
          })
          .catch(() => {
            if (!destroyed) setNeedsGesture(true);
          });
      }
    };

    if (/\.mpd(\?|#|$)/i.test(src)) {
      setFailed(true);
      return;
    }

    void import("hls.js").then(({ default: Hls }) => {
      if (destroyed) return;

      if (Hls.isSupported()) {
        const instance = new Hls({
          enableWorker: false,
          lowLatencyMode: false,
          backBufferLength: 30,
          maxBufferLength: 30,
          liveSyncDurationCount: 3,
          capLevelToPlayerSize: false,
          startLevel: 0,
          autoStartLoad: true,
          manifestLoadingTimeOut: 20000,
          fragLoadingTimeOut: 25000,
        });
        hls = instance;
        instance.on(
          Hls.Events.ERROR,
          (
            _event: unknown,
            data: {
              fatal?: boolean;
              type?: string;
              details?: string;
            },
          ) => {
            if (!data?.fatal) return;
            if (data.type === Hls.ErrorTypes.NETWORK_ERROR) {
              instance.startLoad();
              return;
            }
            if (data.type === Hls.ErrorTypes.MEDIA_ERROR) {
              instance.recoverMediaError();
              return;
            }
            if (!destroyed) setFailed(true);
            instance.destroy();
          },
        );
        instance.on(Hls.Events.MANIFEST_PARSED, () => {
          try {
            instance.startLoad(0);
          } catch {
            /* ignore */
          }
          tryPlay();
        });
        instance.on(Hls.Events.FRAG_LOADED, tryPlay);
        instance.attachMedia(video);
        instance.loadSource(playSrc);
        return;
      }

      if (video.canPlayType("application/vnd.apple.mpegurl")) {
        video.src = playSrc;
        tryPlay();
        return;
      }

      setFailed(true);
    });

    return () => {
      destroyed = true;
      hls?.destroy();
      video.removeAttribute("src");
      video.load();
    };
  }, [src, reloadKey]);

  return (
    <div className="sr-hls">
      <video
        ref={ref}
        title={title}
        muted
        autoPlay
        playsInline
        controls={false}
      />
      {(needsGesture || failed) && (
        <button
          type="button"
          className="sr-hls-overlay"
          onClick={() => {
            if (failed) {
              setReloadKey((n) => n + 1);
              return;
            }
            const video = ref.current;
            if (!video) return;
            video.muted = true;
            void video.play().then(() => setNeedsGesture(false)).catch(() => {
              setNeedsGesture(true);
            });
          }}
        >
          {failed ? <RefreshCw size={22} /> : <Play size={22} fill="currentColor" />}
          <span>{failed ? "Gagal putar · coba lagi" : "Klik untuk putar"}</span>
        </button>
      )}
    </div>
  );
}
