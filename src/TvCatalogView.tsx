import { useDeferredValue, useEffect, useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  List,
  Maximize2,
  Minimize2,
  Play,
  Search,
  X,
} from "lucide-react";
import HlsPlayer from "./HlsPlayer";
import {
  CUSTOM_STREAM_ID,
  isHlsOption,
  parseManualUrl,
  type TvStreamOption,
} from "./tvStreams";
import type { DenflixChannel } from "./denflixStreams";

const RECENT_KEY = "sitroom-tv-catalog-recent";
const SELECTED_KEY = "sitroom-tv-catalog-selected";
const RESULT_LIMIT = 60;
const MIN_QUERY = 2;

type FsElement = HTMLElement & {
  webkitRequestFullscreen?: () => Promise<void> | void;
};
type FsDocument = Document & {
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
};

function topCategory(group?: string): string {
  if (!group) return "Lainnya";
  const first = group.split("·")[0]?.trim() || group;
  return first.split(";")[0]?.trim() || "Lainnya";
}

function isMobileLayout(): boolean {
  return window.matchMedia("(max-width: 900px)").matches;
}

function loadRecent(catalog: DenflixChannel[]): DenflixChannel[] {
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    if (!raw) return [];
    const ids = JSON.parse(raw) as unknown;
    if (!Array.isArray(ids)) return [];
    const byId = new Map(catalog.map((c) => [c.id, c]));
    return ids
      .filter((id): id is string => typeof id === "string")
      .map((id) => byId.get(id))
      .filter((c): c is DenflixChannel => Boolean(c))
      .slice(0, 12);
  } catch {
    return [];
  }
}

function saveRecent(id: string) {
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    const prev = raw ? (JSON.parse(raw) as unknown) : [];
    const ids = Array.isArray(prev)
      ? prev.filter((x): x is string => typeof x === "string")
      : [];
    const next = [id, ...ids.filter((x) => x !== id)].slice(0, 12);
    localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  } catch {
    /* ignore */
  }
}

function preferredDefaultId(catalog: DenflixChannel[]): string {
  const prefer = [
    /ahsan/i,
    /metro/i,
    /tvri/i,
    /kompas/i,
    /cnn/i,
    /indonesia.*news/i,
  ];
  for (const re of prefer) {
    const hit = catalog.find(
      (c) =>
        re.test(c.label) &&
        /\.m3u8(\?|#|$)/i.test(c.hlsUrl ?? "") &&
        /^https:/i.test(c.hlsUrl ?? ""),
    );
    if (hit) return hit.id;
  }
  const httpsM3u = catalog.find(
    (c) =>
      /\.m3u8(\?|#|$)/i.test(c.hlsUrl ?? "") && /^https:/i.test(c.hlsUrl ?? ""),
  );
  return httpsM3u?.id ?? catalog[0]?.id ?? CUSTOM_STREAM_ID;
}

function loadSelectedId(catalog: DenflixChannel[]): string {
  try {
    const id = localStorage.getItem(SELECTED_KEY);
    if (id && catalog.some((c) => c.id === id)) return id;
  } catch {
    /* ignore */
  }
  return preferredDefaultId(catalog);
}

function categoryCounts(
  catalog: DenflixChannel[],
): { name: string; count: number }[] {
  const map = new Map<string, number>();
  for (const c of catalog) {
    const name = topCategory(c.group);
    map.set(name, (map.get(name) ?? 0) + 1);
  }
  return [...map.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "id"));
}

export default function TvCatalogView({
  catalog,
}: {
  catalog: DenflixChannel[];
}) {
  const categories = useMemo(() => categoryCounts(catalog), [catalog]);
  const [selectedId, setSelectedId] = useState(() => loadSelectedId(catalog));
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query.trim().toLowerCase());
  const [category, setCategory] = useState<string>("");
  const [panelOpen, setPanelOpen] = useState(() => !isMobileLayout());
  const [manualUrl, setManualUrl] = useState("");
  const [manualMode, setManualMode] = useState(false);
  const [manualOpen, setManualOpen] = useState(false);
  const [fs, setFs] = useState(false);
  const [recent, setRecent] = useState(() => loadRecent(catalog));

  const selected: TvStreamOption = useMemo(() => {
    if (manualMode) {
      return (
        parseManualUrl(manualUrl) ?? {
          id: CUSTOM_STREAM_ID,
          label: "URL manual",
        }
      );
    }
    return (
      catalog.find((c) => c.id === selectedId) ??
      catalog[0] ?? { id: CUSTOM_STREAM_ID, label: "TV" }
    );
  }, [catalog, selectedId, manualMode, manualUrl]);

  useEffect(() => {
    if (!manualMode && selectedId) {
      localStorage.setItem(SELECTED_KEY, selectedId);
    }
  }, [selectedId, manualMode]);

  useEffect(() => {
    if (!panelOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPanelOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [panelOpen]);

  const filtered = useMemo(() => {
    const q = deferredQuery;
    const hasQuery = q.length >= MIN_QUERY;
    const hasCat = Boolean(category);

    if (!hasQuery && !hasCat) {
      return { mode: "idle" as const, list: [] as DenflixChannel[], total: 0 };
    }

    let list = catalog;
    if (hasCat) {
      list = list.filter((c) => topCategory(c.group) === category);
    }
    if (hasQuery) {
      list = list.filter((c) => {
        const hay = `${c.label} ${c.group ?? ""}`.toLowerCase();
        return hay.includes(q);
      });
    }

    return {
      mode: "results" as const,
      total: list.length,
      list: list.slice(0, RESULT_LIMIT),
    };
  }, [catalog, deferredQuery, category]);

  const pickChannel = (ch: DenflixChannel) => {
    setManualMode(false);
    setSelectedId(ch.id);
    saveRecent(ch.id);
    setRecent(loadRecent(catalog));
    if (isMobileLayout()) setPanelOpen(false);
  };

  const applyManual = () => {
    const parsed = parseManualUrl(manualUrl);
    if (!parsed) return;
    setManualMode(true);
    if (isMobileLayout()) setPanelOpen(false);
  };

  const toggleFs = async () => {
    const root = document.querySelector(".sr-tv1") as FsElement | null;
    if (!root) return;
    const d = document as FsDocument;
    try {
      if (document.fullscreenElement || d.webkitFullscreenElement) {
        await (d.exitFullscreen ?? d.webkitExitFullscreen)?.call(d);
        setFs(false);
      } else {
        await (root.requestFullscreen ?? root.webkitRequestFullscreen)?.call(
          root,
        );
        setFs(true);
      }
    } catch {
      /* ignore */
    }
  };

  useEffect(() => {
    const sync = () => {
      const d = document as FsDocument;
      setFs(Boolean(document.fullscreenElement || d.webkitFullscreenElement));
    };
    document.addEventListener("fullscreenchange", sync);
    document.addEventListener("webkitfullscreenchange", sync);
    return () => {
      document.removeEventListener("fullscreenchange", sync);
      document.removeEventListener("webkitfullscreenchange", sync);
    };
  }, []);

  const stepChannel = (dir: -1 | 1) => {
    if (!catalog.length) return;
    const idx = Math.max(
      0,
      catalog.findIndex((c) => c.id === selectedId),
    );
    const next = catalog[(idx + dir + catalog.length) % catalog.length];
    if (next) pickChannel(next);
  };

  const panel = (
    <aside className="sr-tv1-panel" aria-label="Daftar channel">
      <div className="sr-tv1-panel-head">
        <div>
          <h3>
            <Search size={15} /> Cari channel
          </h3>
          <small>
            {catalog.length.toLocaleString("id-ID")} channel · ketik atau pilih
            kategori
          </small>
        </div>
        <button
          type="button"
          className="btn small sr-tv1-panel-close"
          aria-label="Tutup daftar"
          onClick={() => setPanelOpen(false)}
        >
          <X size={14} />
        </button>
      </div>

      <input
        className="sr-tv-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={`Min. ${MIN_QUERY} huruf, mis. CNN / RCTI`}
        autoComplete="off"
        spellCheck={false}
        enterKeyHint="search"
      />

      <div className="sr-tv1-cats" role="list">
        <button
          type="button"
          className={`sr-tv1-cat${!category ? " active" : ""}`}
          onClick={() => setCategory("")}
        >
          Semua
        </button>
        {categories.map((c) => (
          <button
            key={c.name}
            type="button"
            className={`sr-tv1-cat${category === c.name ? " active" : ""}`}
            onClick={() =>
              setCategory((cur) => (cur === c.name ? "" : c.name))
            }
            title={`${c.count} channel`}
          >
            {c.name}
            <span>{c.count.toLocaleString("id-ID")}</span>
          </button>
        ))}
      </div>

      <div className="sr-tv1-list" role="listbox">
        {filtered.mode === "idle" ? (
          <>
            {recent.length > 0 ? (
              <>
                <div className="sr-tv1-list-label">Baru ditonton</div>
                {recent.map((c) => (
                  <button
                    key={`r-${c.id}`}
                    type="button"
                    className={`sr-tv-list-item${
                      !manualMode && selectedId === c.id ? " active" : ""
                    }`}
                    onClick={() => pickChannel(c)}
                  >
                    <span className="sr-tv-list-label">{c.label}</span>
                    {c.group ? (
                      <span className="sr-tv-list-group">{c.group}</span>
                    ) : null}
                  </button>
                ))}
              </>
            ) : null}
            <div className="sr-tv-list-empty">
              Ketik nama channel (≥{MIN_QUERY} huruf) atau pilih kategori.
              Hasil dibatasi {RESULT_LIMIT}.
            </div>
          </>
        ) : filtered.list.length === 0 ? (
          <div className="sr-tv-list-empty">Tidak ada channel cocok</div>
        ) : (
          <>
            <div className="sr-tv1-list-label">
              {filtered.total.toLocaleString("id-ID")} cocok
              {filtered.total > RESULT_LIMIT
                ? ` · tampil ${RESULT_LIMIT} teratas`
                : ""}
            </div>
            {filtered.list.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`sr-tv-list-item${
                  !manualMode && selectedId === c.id ? " active" : ""
                }`}
                onClick={() => pickChannel(c)}
              >
                <span className="sr-tv-list-label">{c.label}</span>
                {c.group ? (
                  <span className="sr-tv-list-group">{c.group}</span>
                ) : null}
              </button>
            ))}
          </>
        )}
      </div>

      <div className="sr-tv1-manual">
        <button
          type="button"
          className="sr-tv1-manual-toggle"
          onClick={() => setManualOpen((v) => !v)}
        >
          {manualOpen ? "Sembunyikan URL manual" : "Tempel URL manual"}
        </button>
        {manualOpen ? (
          <form
            className="sr-tv-url-row"
            onSubmit={(e) => {
              e.preventDefault();
              applyManual();
            }}
          >
            <input
              className="sr-tv-url"
              type="url"
              inputMode="url"
              spellCheck={false}
              placeholder="https://…/playlist.m3u8"
              value={manualUrl}
              onChange={(e) => setManualUrl(e.target.value)}
            />
            <button className="btn small" type="submit">
              Pasang
            </button>
          </form>
        ) : null}
      </div>
    </aside>
  );

  return (
    <div
      className={`card sr-tv-slot sr-tv1${panelOpen ? " panel-open" : ""}${
        panelOpen ? " sheet-open" : ""
      }`}
    >
      <div className="sr-tv1-stage">
        <div className="sr-tv1-frame">
          {isHlsOption(selected) && selected.hlsUrl ? (
            <HlsPlayer
              key={`${selected.id}-${selected.hlsUrl}`}
              src={selected.hlsUrl}
              title={selected.label}
            />
          ) : (
            <button type="button" className="sr-tv-poster">
              <span className="sr-tv-play" aria-hidden>
                <Play size={22} fill="currentColor" />
              </span>
              <span>{selected.label}</span>
              <small>Buka daftar channel untuk memilih</small>
            </button>
          )}

          <div className="sr-tv1-chrome">
            <div className="sr-tv-badge">
              <small>Live</small>
              <b>{selected.label}</b>
            </div>
            <div className="sr-tv1-chrome-actions">
              <button
                type="button"
                className="btn small"
                title="Channel sebelumnya"
                onClick={() => stepChannel(-1)}
              >
                <ChevronLeft size={14} />
              </button>
              <button
                type="button"
                className="btn small"
                title="Channel berikutnya"
                onClick={() => stepChannel(1)}
              >
                <ChevronRight size={14} />
              </button>
              <button
                type="button"
                className="btn small"
                title={fs ? "Keluar fullscreen" : "Fullscreen"}
                onClick={() => void toggleFs()}
              >
                {fs ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
              </button>
              <button
                type="button"
                className={`btn small${panelOpen ? " active" : ""}`}
                title={panelOpen ? "Tutup daftar" : "Buka daftar channel"}
                onClick={() => setPanelOpen((v) => !v)}
              >
                {panelOpen ? <X size={14} /> : <List size={14} />}
                Channel
              </button>
            </div>
          </div>
        </div>
      </div>

      {panelOpen ? (
        <>
          <button
            type="button"
            className="sr-tv1-backdrop"
            aria-label="Tutup daftar channel"
            onClick={() => setPanelOpen(false)}
          />
          {panel}
        </>
      ) : (
        <button
          type="button"
          className="sr-tv1-fab"
          onClick={() => setPanelOpen(true)}
        >
          <Expand size={16} /> Pilih channel
        </button>
      )}
    </div>
  );
}
