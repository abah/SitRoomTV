import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { Radio } from "lucide-react";
import TvLiveWall from "./TvLiveWall";
import {
  DENFLIX_SOURCE_PAGE,
  denflixDefaultSlotIds,
  loadDenflixCatalog,
  type DenflixChannel,
} from "./denflixStreams";
import "./styles.css";

type AppView = "sitroom-8" | "sitroom-4" | "denflix";

function Clock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const t = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(t);
  }, []);

  const date = now.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  });
  const time = now.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    timeZone: "Asia/Jakarta",
  });

  return (
    <div className="sr-clock">
      <span className="sr-clock-time">{time}</span>
      <span className="sr-clock-date">{date} · WIB</span>
    </div>
  );
}

function currentView(): AppView {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  if (path === "/4") return "sitroom-4";
  if (path === "/denflix") return "denflix";
  return "sitroom-8";
}

function formatCount(n: number): string {
  return n.toLocaleString("id-ID");
}

function App() {
  const [view, setView] = useState<AppView>(currentView);
  const [denflixCatalog, setDenflixCatalog] = useState<DenflixChannel[]>([]);
  const [denflixStatus, setDenflixStatus] = useState<
    "idle" | "loading" | "ready" | "error"
  >("idle");
  const [denflixError, setDenflixError] = useState("");

  useEffect(() => {
    const sync = () => setView(currentView());
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  useEffect(() => {
    if (view !== "denflix") return;
    if (denflixCatalog.length > 0) {
      setDenflixStatus("ready");
      return;
    }
    let cancelled = false;
    setDenflixStatus("loading");
    setDenflixError("");
    void loadDenflixCatalog()
      .then((list) => {
        if (cancelled) return;
        setDenflixCatalog(list);
        setDenflixStatus(list.length ? "ready" : "error");
        if (!list.length) setDenflixError("Playlist Denflix kosong");
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setDenflixStatus("error");
        setDenflixError(
          err instanceof Error ? err.message : "Gagal memuat katalog Denflix",
        );
      });
    return () => {
      cancelled = true;
    };
  }, [view, denflixCatalog.length]);

  const go = (to: string, next: AppView) => {
    window.history.pushState({}, "", to);
    setView(next);
  };

  const isDenflix = view === "denflix";
  const pageSize: 4 | 8 = view === "sitroom-4" ? 4 : 8;
  const denflixCount = denflixCatalog.length;

  return (
    <div className="situroom-app">
      <header className="sr-app-bar">
        <div className="sr-brand">
          <span className="sr-live-dot" aria-hidden />
          <div>
            <h1>{isDenflix ? "SitRoom · Denflix" : "SitRoom TV"}</h1>
            <p>
              {isDenflix
                ? denflixStatus === "ready"
                  ? `${formatCount(denflixCount)} kanal dari denflix.net/tv`
                  : denflixStatus === "loading"
                    ? "Memuat katalog Denflix…"
                    : denflixStatus === "error"
                      ? "Katalog Denflix gagal dimuat"
                      : "Katalog Denflix"
                : `Situation Room · Monitoring ${pageSize} kanal live`}
            </p>
          </div>
        </div>
        <div className="sr-app-meta">
          <nav className="sr-layout-nav" aria-label="Tampilan wall">
            <a
              href="/"
              className={view === "sitroom-8" ? "active" : ""}
              onClick={(e) => {
                e.preventDefault();
                go("/", "sitroom-8");
              }}
            >
              8 TV
            </a>
            <a
              href="/4"
              className={view === "sitroom-4" ? "active" : ""}
              onClick={(e) => {
                e.preventDefault();
                go("/4", "sitroom-4");
              }}
            >
              4 TV
            </a>
            <a
              href="/denflix"
              className={view === "denflix" ? "active" : ""}
              onClick={(e) => {
                e.preventDefault();
                go("/denflix", "denflix");
              }}
            >
              Denflix
            </a>
          </nav>
          <span className="sr-live-badge">
            <Radio size={13} /> LIVE
          </span>
          <Clock />
        </div>
      </header>

      <main className="sr-app-main">
        {isDenflix ? (
          denflixStatus === "ready" && denflixCount > 0 ? (
            <TvLiveWall
              key={`denflix-${denflixCount}`}
              pageSize={8}
              slotCount={8}
              catalog={denflixCatalog}
              defaultIds={denflixDefaultSlotIds(denflixCatalog, 8)}
              storageKey="sitroom-denflix-slots-v2"
              urlStorageKey="sitroom-denflix-slot-urls-v2"
              title="Denflix TV Live"
              subtitle={`${formatCount(denflixCount)} channel · cari di menu layar · sumber ${DENFLIX_SOURCE_PAGE.replace("https://", "")}`}
              searchable
            />
          ) : (
            <div className="card sr-tv-slot sr-denflix-status">
              <h3>Denflix TV Live</h3>
              {denflixStatus === "loading" || denflixStatus === "idle" ? (
                <p>Memuat {formatCount(4000)}+ channel dari playlist Denflix…</p>
              ) : (
                <>
                  <p>Gagal memuat katalog.</p>
                  <small>{denflixError}</small>
                  <button
                    className="btn"
                    type="button"
                    onClick={() => setDenflixStatus("idle")}
                  >
                    Coba lagi
                  </button>
                </>
              )}
            </div>
          )
        ) : (
          <TvLiveWall
            key={pageSize}
            pageSize={pageSize}
            title="Kanal TV Live"
            subtitle={
              pageSize === 4
                ? "4 layar per halaman · pilih stasiun di tiap kotak"
                : "8 layar · pilih stasiun bebas di tiap kotak"
            }
          />
        )}
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
