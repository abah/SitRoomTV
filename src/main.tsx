import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { Radio } from "lucide-react";
import TvLiveWall from "./TvLiveWall";
import {
  DENFLIX_STREAM_CATALOG,
  denflixDefaultSlotIds,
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

function App() {
  const [view, setView] = useState<AppView>(currentView);

  useEffect(() => {
    const sync = () => setView(currentView());
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const go = (to: string, next: AppView) => {
    window.history.pushState({}, "", to);
    setView(next);
  };

  const isDenflix = view === "denflix";
  const pageSize: 4 | 8 = view === "sitroom-4" ? 4 : 8;
  const denflixSlots = Math.max(8, DENFLIX_STREAM_CATALOG.length);

  return (
    <div className="situroom-app">
      <header className="sr-app-bar">
        <div className="sr-brand">
          <span className="sr-live-dot" aria-hidden />
          <div>
            <h1>{isDenflix ? "SitRoom · Denflix" : "SitRoom TV"}</h1>
            <p>
              {isDenflix
                ? `${DENFLIX_STREAM_CATALOG.length} kanal dari denflix.net/tv`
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
          <TvLiveWall
            key="denflix"
            pageSize={8}
            slotCount={denflixSlots}
            catalog={DENFLIX_STREAM_CATALOG}
            defaultIds={denflixDefaultSlotIds(denflixSlots)}
            storageKey="sitroom-denflix-slots"
            urlStorageKey="sitroom-denflix-slot-urls"
            title="Denflix TV Live"
            subtitle={`${DENFLIX_STREAM_CATALOG.length} channel · geser halaman · sumber denflix.net/tv`}
          />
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
