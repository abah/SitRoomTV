import { useEffect, useState } from "react";
import BrandMark from "./BrandMark";
import type { FeedMode } from "@/lib/types";

const MESSAGES_UMUM = [
  "Menghubungkan ke media Indonesia…",
  "Mengambil daftar terpopuler…",
  "Menghitung ranking lintas media…",
  "Menyusun headline untuk Anda…",
];

const MESSAGES_KEUANGAN = [
  "Menghubungkan ke media keuangan…",
  "Mengambil berita pasar modal…",
  "Merangking saham & investasi…",
  "Menyusun headline keuangan…",
];

export default function BootLoading({ mode }: { mode: FeedMode }) {
  const messages = mode === "keuangan" ? MESSAGES_KEUANGAN : MESSAGES_UMUM;
  const [messageIndex, setMessageIndex] = useState(0);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const messageTimer = window.setInterval(() => {
      setMessageIndex((current) => (current + 1) % messages.length);
    }, 1800);
    const elapsedTimer = window.setInterval(() => {
      setElapsed((value) => value + 1);
    }, 1000);
    return () => {
      window.clearInterval(messageTimer);
      window.clearInterval(elapsedTimer);
    };
  }, [messages.length]);

  const progress = Math.min(92, 18 + elapsed * 12);

  return (
    <div className="boot-loading" role="status" aria-live="polite" aria-busy="true">
      <div className="boot-loading__stage">
        <div className="boot-loading__orb" aria-hidden>
          <span className="boot-loading__ring boot-loading__ring--outer" />
          <span className="boot-loading__ring boot-loading__ring--mid" />
          <span className="boot-loading__beam" />
          <BrandMark className="boot-loading__mark" />
        </div>

        <div className="boot-loading__brand">
          <span className="boot-loading__name">SOROT</span>
          <span className="boot-loading__tag">
            {mode === "keuangan" ? "Keuangan & pasar modal" : "Berita terpopuler Indonesia"}
          </span>
        </div>

        <div className="boot-loading__progress" aria-hidden>
          <div className="boot-loading__progress-track">
            <div className="boot-loading__progress-fill" style={{ width: `${progress}%` }} />
            <div className="boot-loading__progress-shine" />
          </div>
        </div>

        <p className="boot-loading__message" key={messageIndex}>
          {messages[messageIndex]}
        </p>
        <p className="boot-loading__hint">Sebentar saja — sistem sedang bekerja</p>

        <div className="boot-loading__skeleton" aria-hidden>
          <div className="boot-loading__skel-row boot-loading__skel-row--lead">
            <span className="boot-loading__skel-rank" />
            <span className="boot-loading__skel-body">
              <span className="boot-loading__skel-line boot-loading__skel-line--meta" />
              <span className="boot-loading__skel-line boot-loading__skel-line--title" />
              <span className="boot-loading__skel-line boot-loading__skel-line--title-short" />
            </span>
          </div>
          <div className="boot-loading__skel-row">
            <span className="boot-loading__skel-rank" />
            <span className="boot-loading__skel-body">
              <span className="boot-loading__skel-line boot-loading__skel-line--meta" />
              <span className="boot-loading__skel-line boot-loading__skel-line--title" />
            </span>
          </div>
          <div className="boot-loading__skel-row">
            <span className="boot-loading__skel-rank" />
            <span className="boot-loading__skel-body">
              <span className="boot-loading__skel-line boot-loading__skel-line--meta" />
              <span className="boot-loading__skel-line boot-loading__skel-line--title-short" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
