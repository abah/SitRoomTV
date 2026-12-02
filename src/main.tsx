import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { Radio } from "lucide-react";
import TvLiveWall from "./TvLiveWall";
import TvCatalogView from "./TvCatalogView";
import {
  denflixDefaultSlotIds,
  loadDenflixCatalog,
  type DenflixChannel,
} from "./denflixStreams";
import "./styles.css";

type AppView = "sitroom-8" | "sitroom-4" | "tv" | "tv8";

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
  if (path === "/tv8") return "tv8";
  if (path === "/tv" || path === "/denflix") return "tv";
  return "sitroom-8";
}

function formatCount(n: number): string {
  return n.toLocaleString("id-ID");
}

function App() {
  const [view, setView] = useState<AppView>(currentView);
  const [tvCatalog, setTvCatalog] = useState<DenflixChannel[]>([]);
  const [tvStatus, setTvStatus] = useState<"idle" | "loading" | "ready" | "error">(
    "idle",
  );
  const [tvError, setTvError] = useState("");

  useEffect(() => {
    const sync = () => setView(currentView());
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  useEffect(() => {
    if (window.location.pathname.replace(/\/+$/, "") === "/denflix") {
      window.history.replaceState({}, "", "/tv");
    }
  }, []);

  const needsCatalog = view === "tv" || view === "tv8";

  useEffect(() => {
    if (!needsCatalog) return;
    if (tvCatalog.length > 0) {
      setTvStatus("ready");
      return;
    }
    let cancelled = false;
    setTvStatus("loading");
    setTvError("");
    void loadDenflixCatalog()
      .then((list) => {
        if (cancelled) return;
        setTvCatalog(list);
        setTvStatus(list.length ? "ready" : "error");
        if (!list.length) setTvError("Playlist TV kosong");
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setTvStatus("error");
        setTvError(
          err instanceof Error ? err.message : "Gagal memuat katalog TV",
        );
      });
    return () => {
      cancelled = true;
    };
  }, [needsCatalog, tvCatalog.length]);

  const go = (to: string, next: AppView) => {
    window.history.pushState({}, "", to);
    setView(next);
  };

  const pageSize: 4 | 8 = view === "sitroom-4" ? 4 : 8;
  const tvCount = tvCatalog.length;
  const catalogReady = tvStatus === "ready" && tvCount > 0;

  const brandSub =
    view === "tv"
      ? tvStatus === "ready"
        ? `1 layar · ${formatCount(tvCount)} channel`
        : tvStatus === "loading"
          ? "Memuat katalog TV…"
          : tvStatus === "error"
            ? "Katalog TV gagal dimuat"
            : "Katalog TV"
      : view === "tv8"
        ? tvStatus === "ready"
          ? `8 layar · ${formatCount(tvCount)} channel`
          : tvStatus === "loading"
            ? "Memuat katalog TV…"
            : tvStatus === "error"
              ? "Katalog TV gagal dimuat"
              : "Wall TV"
        : `Situation Room · Monitoring ${pageSize} kanal live`;

  return (
    <div className="situroom-app">
      <header className="sr-app-bar">
        <div className="sr-brand">
          <span className="sr-live-dot" aria-hidden />
          <div>
            <h1>SitRoom TV</h1>
            <p>{brandSub}</p>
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
              href="/tv"
              className={view === "tv" ? "active" : ""}
              onClick={(e) => {
                e.preventDefault();
                go("/tv", "tv");
              }}
            >
              TV
            </a>
            <a
              href="/tv8"
              className={view === "tv8" ? "active" : ""}
              onClick={(e) => {
                e.preventDefault();
                go("/tv8", "tv8");
              }}
            >
              TV 8
            </a>
          </nav>
          <span className="sr-live-badge">
            <Radio size={13} /> LIVE
          </span>
          <Clock />
        </div>
      </header>

      <main className="sr-app-main">
        {view === "tv" ? (
          catalogReady ? (
            <TvCatalogView key={`tv-${tvCount}`} catalog={tvCatalog} />
          ) : (
            <div className="card sr-tv-slot sr-tv-catalog-status">
              <h3>TV Live</h3>
              {tvStatus === "loading" || tvStatus === "idle" ? (
                <p>Memuat {formatCount(4000)}+ channel…</p>
              ) : (
                <>
                  <p>Gagal memuat katalog.</p>
                  <small>{tvError}</small>
                  <button
                    className="btn"
                    type="button"
                    onClick={() => setTvStatus("idle")}
                  >
                    Coba lagi
                  </button>
                </>
              )}
            </div>
          )
        ) : view === "tv8" ? (
          catalogReady ? (
            <TvLiveWall
              key={`tv8-${tvCount}`}
              pageSize={8}
              slotCount={8}
              catalog={tvCatalog}
              defaultIds={denflixDefaultSlotIds(tvCatalog, 8)}
              storageKey="sitroom-tv8-slots"
              urlStorageKey="sitroom-tv8-slot-urls"
              title="TV Wall 8"
              subtitle={`${formatCount(tvCount)} channel · cari di menu tiap layar`}
              searchable
            />
          ) : (
            <div className="card sr-tv-slot sr-tv-catalog-status">
              <h3>TV Wall 8</h3>
              {tvStatus === "loading" || tvStatus === "idle" ? (
                <p>Memuat {formatCount(4000)}+ channel…</p>
              ) : (
                <>
                  <p>Gagal memuat katalog.</p>
                  <small>{tvError}</small>
                  <button
                    className="btn"
                    type="button"
                    onClick={() => setTvStatus("idle")}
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
