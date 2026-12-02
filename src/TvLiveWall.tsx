import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  ExternalLink,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RefreshCw,
  Settings2,
  Tv,
  X,
} from "lucide-react";
import {
  CUSTOM_STREAM_ID,
  TV_STREAM_CATALOG,
  defaultSlotStreamIds,
  embedUrl,
  emptyPlayingSlots,
  isHlsOption,
  openSourceLabel,
  parseManualUrl,
  watchUrl,
  type TvStreamOption,
} from "./tvStreams";
import HlsPlayer from "./HlsPlayer";

type FsElement = HTMLElement & {
  webkitRequestFullscreen?: () => Promise<void> | void;
};
type FsDocument = Document & {
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
};

function isFsActive(el: Element | null): boolean {
  const d = document as FsDocument;
  return Boolean(
    el && (document.fullscreenElement ?? d.webkitFullscreenElement) === el,
  );
}

function loadSlotStreams(
  storageKey: string,
  catalog: TvStreamOption[],
  defaults: string[],
): string[] {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return defaults;
    return defaults.map((fallback, i) => {
      const id = parsed[i];
      if (id === CUSTOM_STREAM_ID) return CUSTOM_STREAM_ID;
      return typeof id === "string" && catalog.some((o) => o.id === id)
        ? id
        : fallback;
    });
  } catch {
    return defaults;
  }
}

function loadSlotUrls(storageKey: string, slotCount: number): string[] {
  const empty = Array.from({ length: slotCount }, () => "");
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return empty;
    return empty.map((_, i) =>
      typeof parsed[i] === "string" ? parsed[i] : "",
    );
  } catch {
    return empty;
  }
}

export default function TvLiveWall({
  title = "Kanal TV Live",
  subtitle,
  pageSize = 8,
  headerActions,
  className = "",
  catalog = TV_STREAM_CATALOG,
  slotCount: slotCountProp,
  defaultIds,
  storageKey = "sitroom-tv-slots",
  urlStorageKey = "sitroom-tv-slot-urls",
  searchable = false,
}: {
  title?: string;
  subtitle?: string;
  pageSize?: 4 | 8;
  headerActions?: ReactNode;
  className?: string;
  catalog?: TvStreamOption[];
  slotCount?: number;
  defaultIds?: string[];
  storageKey?: string;
  urlStorageKey?: string;
  /** Filter input untuk katalog besar (ribuan channel). */
  searchable?: boolean;
}) {
  const wallFsRef = useRef<HTMLDivElement>(null);
  const slotCount = Math.max(
    1,
    slotCountProp ?? Math.max(pageSize, defaultIds?.length ?? 8),
  );
  const resolvedDefaults = (
    defaultIds?.slice(0, slotCount) ??
    (catalog === TV_STREAM_CATALOG
      ? defaultSlotStreamIds().slice(0, slotCount)
      : catalog.slice(0, slotCount).map((s) => s.id))
  ).slice();
  while (resolvedDefaults.length < slotCount) {
    resolvedDefaults.push(
      catalog[resolvedDefaults.length % Math.max(catalog.length, 1)]?.id ??
        CUSTOM_STREAM_ID,
    );
  }

  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<string[]>(() =>
    loadSlotStreams(storageKey, catalog, resolvedDefaults),
  );
  const [customUrls, setCustomUrls] = useState<string[]>(() =>
    loadSlotUrls(urlStorageKey, slotCount),
  );
  const [urlDraft, setUrlDraft] = useState<string[]>(() =>
    loadSlotUrls(urlStorageKey, slotCount),
  );
  const [playing, setPlaying] = useState<boolean[]>(() =>
    emptyPlayingSlots(slotCount),
  );
  const [enlarged, setEnlarged] = useState<number | null>(null);
  const [wallOpen, setWallOpen] = useState(false);
  const [wallFs, setWallFs] = useState(false);
  const [menuSlot, setMenuSlot] = useState<number | null>(null);
  const [catalogQuery, setCatalogQuery] = useState("");
  const [catalogPage, setCatalogPage] = useState(0);

  const resolveOption = (id: string): TvStreamOption => {
    if (id === CUSTOM_STREAM_ID) {
      return { id: CUSTOM_STREAM_ID, label: "URL manual" };
    }
    return catalog.find((o) => o.id === id) ?? catalog[0] ?? TV_STREAM_CATALOG[0];
  };

  const nextCatalogId = (currentId: string): string => {
    const list = catalog.filter((o) => o.id !== CUSTOM_STREAM_ID);
    if (!list.length) return currentId;
    const idx = list.findIndex((o) => o.id === currentId);
    return list[(idx + 1) % list.length]?.id ?? list[0].id;
  };

  const pageCount = Math.max(1, Math.ceil(slotCount / pageSize));
  const safePage = Math.min(page, pageCount - 1);
  const visibleSlots = Array.from(
    { length: pageSize },
    (_, i) => safePage * pageSize + i,
  ).filter((i) => i < slotCount);
  const countLabel = `${pageSize} TV`;
  const resolvedSubtitle =
    subtitle ??
    (pageSize === 4
      ? `4 layar per halaman · pilih stasiun di tiap kotak`
      : "8 layar · pilih stasiun bebas di tiap kotak");

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(selected));
  }, [selected, storageKey]);

  useEffect(() => {
    localStorage.setItem(urlStorageKey, JSON.stringify(customUrls));
  }, [customUrls, urlStorageKey]);

  const playVisible = (on = true) => {
    setPlaying((p) => {
      const next = [...p];
      for (const i of visibleSlots) next[i] = on;
      return next;
    });
  };

  const optionFor = (slot: number) => {
    if (selected[slot] === CUSTOM_STREAM_ID) {
      return parseManualUrl(customUrls[slot]) ?? resolveOption(CUSTOM_STREAM_ID);
    }
    return resolveOption(selected[slot]);
  };

  const applyManualUrl = (slot: number, raw = urlDraft[slot]) => {
    const parsed = parseManualUrl(raw);
    if (!parsed) return;
    setCustomUrls((u) => {
      const next = [...u];
      next[slot] = raw.trim();
      return next;
    });
    setUrlDraft((u) => {
      const next = [...u];
      next[slot] = raw.trim();
      return next;
    });
    setSlotStream(slot, CUSTOM_STREAM_ID, true);
  };

  const tryNextLink = (slot: number) => {
    setSelected((s) => {
      const next = [...s];
      next[slot] = nextCatalogId(s[slot]);
      return next;
    });
    setPlaying((p) => {
      const next = [...p];
      next[slot] = true;
      return next;
    });
  };

  const setSlotStream = (slot: number, id: string, start = false) => {
    setSelected((s) => {
      const next = [...s];
      next[slot] = id;
      return next;
    });
    if (start) {
      setPlaying((p) => {
        const next = [...p];
        next[slot] = true;
        return next;
      });
    }
  };

  useEffect(() => {
    setPage((n) => Math.min(n, Math.max(0, pageCount - 1)));
  }, [pageCount]);

  useEffect(() => {
    if (menuSlot == null) {
      setCatalogQuery("");
      setCatalogPage(0);
      return;
    }
    const onPointer = (e: PointerEvent) => {
      const target = e.target as Element | null;
      if (!target?.closest?.(".sr-tv-player.menu-open")) {
        setMenuSlot(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuSlot(null);
    };
    document.addEventListener("pointerdown", onPointer);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("keydown", onKey);
    };
  }, [menuSlot]);

  const enlargedOpt = enlarged != null ? optionFor(enlarged) : null;

  const openWall = () => {
    playVisible(true);
    setEnlarged(null);
    setWallOpen(true);
  };

  const closeWall = async () => {
    setWallOpen(false);
    setWallFs(false);
    const d = document as FsDocument;
    if (document.fullscreenElement || d.webkitFullscreenElement) {
      try {
        await (d.exitFullscreen ?? d.webkitExitFullscreen)?.call(d);
      } catch {
        /* ignore */
      }
    }
  };

  const toggleBrowserFullscreen = async () => {
    const el = wallFsRef.current as FsElement | null;
    if (!el) return;
    const d = document as FsDocument;
    try {
      if (isFsActive(el)) {
        await (d.exitFullscreen ?? d.webkitExitFullscreen)?.call(d);
      } else {
        await (el.requestFullscreen ?? el.webkitRequestFullscreen)?.call(el);
      }
    } catch {
      /* browser menolak fullscreen */
    }
  };

  useEffect(() => {
    if (!wallOpen) return;
    const sync = () => setWallFs(isFsActive(wallFsRef.current));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") void closeWall();
    };
    document.addEventListener("fullscreenchange", sync);
    document.addEventListener("webkitfullscreenchange", sync);
    window.addEventListener("keydown", onKey);
    const t = window.setTimeout(() => {
      void toggleBrowserFullscreen();
    }, 80);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("fullscreenchange", sync);
      document.removeEventListener("webkitfullscreenchange", sync);
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wallOpen]);

  const SEARCH_PAGE_SIZE = 40;

  const filteredCatalog = (() => {
    if (!searchable) return catalog;
    const q = catalogQuery.trim().toLowerCase();
    if (!q) return catalog;
    return catalog.filter((o) => {
      const hay = `${o.label} ${o.group ?? ""}`.toLowerCase();
      return hay.includes(q);
    });
  })();

  const catalogPageCount = Math.max(
    1,
    Math.ceil(filteredCatalog.length / SEARCH_PAGE_SIZE),
  );
  const safeCatalogPage = Math.min(catalogPage, catalogPageCount - 1);
  const pagedCatalog = searchable
    ? filteredCatalog.slice(
        safeCatalogPage * SEARCH_PAGE_SIZE,
        safeCatalogPage * SEARCH_PAGE_SIZE + SEARCH_PAGE_SIZE,
      )
    : catalog;

  const streamSelect = (slot: number, mini = false) => {
    const currentId = selected[slot];
    const current = resolveOption(currentId);

    if (!searchable) {
      return (
        <select
          className={`sr-tv-select${mini ? " sr-tv-select-mini" : ""}`}
          value={currentId}
          onChange={(e) => setSlotStream(slot, e.target.value, !mini)}
        >
          <option value={CUSTOM_STREAM_ID}>URL manual</option>
          {catalog.map((o) => (
            <option key={o.id} value={o.id}>
              {o.label}
            </option>
          ))}
        </select>
      );
    }

    const total = catalog.length;
    const q = catalogQuery.trim();

    return (
      <div className={`sr-tv-pick searchable${mini ? " mini" : ""}`}>
        <input
          className={`sr-tv-search${mini ? " mini" : ""}`}
          type="search"
          value={catalogQuery}
          onChange={(e) => {
            setCatalogQuery(e.target.value);
            setCatalogPage(0);
          }}
          placeholder={`Filter / browse · ${total.toLocaleString("id-ID")} channel`}
          autoComplete="off"
          spellCheck={false}
          aria-label="Cari channel"
        />
        <div
          className={`sr-tv-list${mini ? " mini" : ""}`}
          role="listbox"
          aria-label="Daftar channel"
        >
          <button
            type="button"
            role="option"
            aria-selected={currentId === CUSTOM_STREAM_ID}
            className={`sr-tv-list-item${
              currentId === CUSTOM_STREAM_ID ? " active" : ""
            }`}
            onClick={() => setSlotStream(slot, CUSTOM_STREAM_ID, !mini)}
          >
            URL manual
          </button>
          {currentId !== CUSTOM_STREAM_ID ? (
            <button
              type="button"
              role="option"
              aria-selected
              className="sr-tv-list-item active"
              onClick={() => setSlotStream(slot, currentId, true)}
            >
              <span className="sr-tv-list-label">{current.label}</span>
              {current.group ? (
                <span className="sr-tv-list-group">{current.group}</span>
              ) : null}
            </button>
          ) : null}
          {pagedCatalog
            .filter((o) => o.id !== currentId)
            .map((o) => (
              <button
                key={o.id}
                type="button"
                role="option"
                aria-selected={false}
                className="sr-tv-list-item"
                onClick={() => {
                  setSlotStream(slot, o.id, true);
                  if (!mini) setMenuSlot(null);
                }}
                title={o.group ? `${o.label} · ${o.group}` : o.label}
              >
                <span className="sr-tv-list-label">{o.label}</span>
                {o.group ? (
                  <span className="sr-tv-list-group">{o.group}</span>
                ) : null}
              </button>
            ))}
          {pagedCatalog.length === 0 ? (
            <div className="sr-tv-list-empty">Tidak ada channel cocok</div>
          ) : null}
        </div>
        <div className="sr-tv1-pager mini">
          <button
            type="button"
            className="btn small"
            disabled={safeCatalogPage <= 0}
            onClick={() => setCatalogPage((n) => Math.max(0, n - 1))}
          >
            <ChevronLeft size={12} />
          </button>
          <span>
            {safeCatalogPage + 1}/{catalogPageCount}
          </span>
          <button
            type="button"
            className="btn small"
            disabled={safeCatalogPage >= catalogPageCount - 1}
            onClick={() =>
              setCatalogPage((n) => Math.min(catalogPageCount - 1, n + 1))
            }
          >
            <ChevronRight size={12} />
          </button>
        </div>
        <small className="sr-tv-search-meta">
          {filteredCatalog.length.toLocaleString("id-ID")} channel
          {q ? ` · “${q}”` : ""} · {SEARCH_PAGE_SIZE}/halaman
        </small>
      </div>
    );
  };

  const urlInput = (slot: number) => (
    <form
      className="sr-tv-url-row"
      onSubmit={(e) => {
        e.preventDefault();
        applyManualUrl(slot);
      }}
    >
      <input
        className="sr-tv-url"
        type="url"
        inputMode="url"
        spellCheck={false}
        placeholder="Tempel URL live: .m3u8 / YouTube / embed resmi"
        value={urlDraft[slot] ?? ""}
        onChange={(e) =>
          setUrlDraft((u) => {
            const next = [...u];
            next[slot] = e.target.value;
            return next;
          })
        }
      />
      <button className="btn small" type="submit">
        Pasang
      </button>
    </form>
  );

  const renderPlayer = (slot: number, mode: "grid" | "wall" | "single") => {
    const opt = optionFor(slot);
    const isPlaying = playing[slot] || mode === "wall" || mode === "single";
    const menuOpen = mode === "grid" && menuSlot === slot;

    return (
      <div
        key={`${mode}-${slot}`}
        className={`sr-tv-player${mode === "wall" ? " wall" : ""}${
          menuOpen ? " menu-open" : ""
        }`}
      >
        {mode === "wall" && (
          <div className="sr-tv-player-head">
            <div>
              <small>Layar {slot + 1}</small>
            </div>
            <div className="sr-tv-wall-pick">
              {streamSelect(slot, true)}
              <button
                className="btn small"
                type="button"
                title="Coba link berikutnya"
                onClick={() => tryNextLink(slot)}
              >
                <RefreshCw size={12} />
              </button>
            </div>
          </div>
        )}
        <div className="sr-tv-frame">
          {isPlaying ? (
            isHlsOption(opt) && opt.hlsUrl ? (
              <HlsPlayer
                key={`${mode}-${slot}-${opt.id}-${opt.hlsUrl}`}
                src={opt.hlsUrl}
                title={opt.label}
              />
            ) : (
              <iframe
                key={`${mode}-${slot}-${opt.id}-${opt.embedSrc ?? opt.videoId ?? ""}`}
                src={embedUrl(opt, true)}
                title={opt.label}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            )
          ) : (
            <button
              type="button"
              className="sr-tv-poster"
              onClick={() =>
                setPlaying((p) => {
                  const next = [...p];
                  next[slot] = true;
                  return next;
                })
              }
            >
              <span className="sr-tv-play" aria-hidden>
                <Play size={20} fill="currentColor" />
              </span>
              <span>{opt.label}</span>
              <small>Klik untuk putar live</small>
            </button>
          )}

          {mode === "grid" && (
            <>
              <div className="sr-tv-chrome">
                <div className="sr-tv-badge">
                  <small>Layar {slot + 1}</small>
                  <b>{opt.label}</b>
                </div>
                <button
                  type="button"
                  className={`sr-tv-menu-btn${menuOpen ? " active" : ""}`}
                  title={menuOpen ? "Tutup menu" : "Buka menu"}
                  aria-expanded={menuOpen}
                  onClick={(e) => {
                    e.stopPropagation();
                    setMenuSlot((cur) => (cur === slot ? null : slot));
                  }}
                >
                  {menuOpen ? <X size={14} /> : <Settings2 size={14} />}
                </button>
              </div>

              {menuOpen && (
                <div
                  className="sr-tv-menu"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="sr-tv-menu-actions">
                    <button
                      className="btn small"
                      type="button"
                      onClick={() =>
                        setPlaying((p) => {
                          const next = [...p];
                          next[slot] = !next[slot];
                          return next;
                        })
                      }
                    >
                      {playing[slot] ? <Pause size={13} /> : <Play size={13} />}
                      {playing[slot] ? "Pause" : "Putar"}
                    </button>
                    <button
                      className="btn small"
                      type="button"
                      title="Coba link berikutnya"
                      onClick={() => tryNextLink(slot)}
                    >
                      <RefreshCw size={13} /> Link lain
                    </button>
                    <button
                      className="btn small"
                      type="button"
                      onClick={() => {
                        setPlaying((p) => {
                          const next = [...p];
                          next[slot] = true;
                          return next;
                        });
                        setMenuSlot(null);
                        setEnlarged(slot);
                      }}
                      title="Perbesar"
                    >
                      <Expand size={13} /> Perbesar
                    </button>
                  </div>
                  {streamSelect(slot)}
                  {urlInput(slot)}
                  <div className="sr-tv-menu-foot">
                    <small>
                      {catalog.length.toLocaleString("id-ID")} opsi · tempel URL
                      jika perlu
                    </small>
                    <a
                      className="sr-tv-open"
                      href={watchUrl(opt)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <ExternalLink size={12} /> {openSourceLabel(opt)}
                    </a>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      <div className={`card sr-tv-slot ${className}`.trim()}>
        <div className="sr-feed-head">
          <h3>
            <Tv size={16} /> <span className="sr-tv-title-text">{title}</span>
          </h3>
          <div className="sr-tv-head-actions">
            <small className="sr-tv-subtitle">{resolvedSubtitle}</small>
            {headerActions}
            {pageCount > 1 && (
              <div className="sr-tv-pager">
                <button
                  type="button"
                  className="btn small"
                  disabled={safePage <= 0}
                  onClick={() => setPage((n) => Math.max(0, n - 1))}
                  aria-label="Halaman sebelumnya"
                >
                  <ChevronLeft size={14} />
                  <span className="sr-btn-label">Prev</span>
                </button>
                <span>
                  {safePage + 1}/{pageCount}
                </span>
                <button
                  type="button"
                  className="btn small"
                  disabled={safePage >= pageCount - 1}
                  onClick={() => setPage((n) => Math.min(pageCount - 1, n + 1))}
                  aria-label="Halaman berikutnya"
                >
                  <span className="sr-btn-label">Next</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            )}
            <button
              type="button"
              className="btn small"
              onClick={() => playVisible(true)}
              title="Putar layar di halaman ini"
            >
              <Play size={13} />
              <span className="sr-btn-label">Putar semua</span>
            </button>
            <button
              type="button"
              className="btn small primary"
              onClick={openWall}
              title={`Fullscreen ${countLabel}`}
            >
              <Maximize2 size={13} />
              <span className="sr-btn-label">Fullscreen</span>
            </button>
          </div>
        </div>

        <div className={`sr-tv-grid sr-tv-grid-${pageSize}`}>
          {visibleSlots.map((slot) => renderPlayer(slot, "grid"))}
        </div>
      </div>

      {wallOpen && (
        <div className="sr-tv-wall-overlay" role="dialog" aria-modal>
          <div className="sr-tv-wall" ref={wallFsRef}>
            <header className="sr-tv-wall-bar">
              <div>
                <b>
                  Monitoring TV — {visibleSlots.length} layar
                  {pageCount > 1 ? ` · halaman ${safePage + 1}/${pageCount}` : ""}
                </b>
                <small>
                  {wallFs
                    ? "Mode layar penuh browser · Esc untuk keluar"
                    : "Tekan Layar penuh untuk mengisi monitor"}
                </small>
              </div>
              <div className="sr-screen-actions">
                <button
                  className="btn small"
                  type="button"
                  onClick={() => void toggleBrowserFullscreen()}
                >
                  {wallFs ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
                  {wallFs ? "Keluar FS" : "Layar penuh"}
                </button>
                <button
                  className="btn small"
                  type="button"
                  onClick={() => void closeWall()}
                >
                  <X size={14} /> Tutup
                </button>
              </div>
            </header>
            <div className={`sr-tv-wall-grid sr-tv-wall-grid-${pageSize}`}>
              {visibleSlots.map((slot) => renderPlayer(slot, "wall"))}
            </div>
          </div>
        </div>
      )}

      {enlarged != null && enlargedOpt && (
        <div className="sr-screen-overlay" role="dialog" aria-modal>
          <div className="sr-screen sr-tv-enlarged">
            <header className="sr-screen-bar">
              <div>
                <b>
                  Layar {enlarged + 1} — {enlargedOpt.label}
                </b>
                <small>Pilih stasiun dari menu</small>
              </div>
              <div className="sr-screen-actions">
                {streamSelect(enlarged, true)}
                <button
                  className="btn small"
                  type="button"
                  title="Coba link berikutnya"
                  onClick={() => tryNextLink(enlarged)}
                >
                  <RefreshCw size={14} /> Link lain
                </button>
                <button
                  className="btn small primary"
                  type="button"
                  onClick={() => {
                    setEnlarged(null);
                    openWall();
                  }}
                >
                  <Maximize2 size={14} /> Wall {countLabel}
                </button>
                <a
                  className="btn small"
                  href={watchUrl(enlargedOpt)}
                  target="_blank"
                  rel="noreferrer"
                >
                  <ExternalLink size={14} /> {openSourceLabel(enlargedOpt)}
                </a>
                <button className="btn small" onClick={() => setEnlarged(null)}>
                  <X size={14} /> Tutup
                </button>
              </div>
            </header>
            <div className="sr-tv-enlarged-frame">
              {isHlsOption(enlargedOpt) && enlargedOpt.hlsUrl ? (
                <HlsPlayer
                  key={`enlarged-${enlarged}-${enlargedOpt.id}-${enlargedOpt.hlsUrl}`}
                  src={enlargedOpt.hlsUrl}
                  title={enlargedOpt.label}
                />
              ) : (
                <iframe
                  key={`enlarged-${enlarged}-${enlargedOpt.id}-${enlargedOpt.embedSrc ?? enlargedOpt.videoId ?? ""}`}
                  src={embedUrl(enlargedOpt, true)}
                  title={enlargedOpt.label}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
