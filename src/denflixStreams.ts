/** Katalog TV Denflix — sumber penuh: https://denflix.net/tv/populer-indonesia.m3u */
import type { TvStreamOption } from "./tvStreams";

export const DENFLIX_SOURCE_PAGE = "https://denflix.net/tv";
export const DENFLIX_PLAYLIST_URL =
  "https://denflix.net/tv/populer-indonesia.m3u";
export const DENFLIX_CHANNELS_ASSET = "/denflix-channels.json";

export type DenflixChannel = TvStreamOption & {
  group?: string;
  altUrls?: string[];
};

type DenflixPayload = {
  source?: string;
  count?: number;
  channels?: DenflixChannel[];
};

/** Snapshot awal (kosong); diisi setelah loadDenflixCatalog(). */
export let DENFLIX_STREAM_CATALOG: DenflixChannel[] = [];

export function denflixDefaultSlotIds(
  catalog: DenflixChannel[] = DENFLIX_STREAM_CATALOG,
  count = 8,
): string[] {
  const ids = catalog.map((s) => s.id);
  if (!ids.length) return Array.from({ length: count }, () => "custom");
  return Array.from({ length: count }, (_, i) => ids[i % ids.length]);
}

function normalizeChannel(raw: DenflixChannel): DenflixChannel | null {
  if (!raw || typeof raw !== "object") return null;
  if (typeof raw.id !== "string" || !raw.id) return null;
  if (typeof raw.label !== "string" || !raw.label) return null;
  if (typeof raw.hlsUrl !== "string" || !raw.hlsUrl) return null;
  const out: DenflixChannel = {
    id: raw.id,
    label: raw.label,
    hlsUrl: raw.hlsUrl,
    pageUrl:
      typeof raw.pageUrl === "string" && raw.pageUrl
        ? raw.pageUrl
        : DENFLIX_SOURCE_PAGE,
  };
  if (typeof raw.group === "string" && raw.group) out.group = raw.group;
  if (Array.isArray(raw.altUrls) && raw.altUrls.length) {
    out.altUrls = raw.altUrls.filter(
      (u): u is string => typeof u === "string" && u.startsWith("http"),
    );
  }
  return out;
}

export async function loadDenflixCatalog(): Promise<DenflixChannel[]> {
  const res = await fetch(DENFLIX_CHANNELS_ASSET, { cache: "no-cache" });
  if (!res.ok) {
    throw new Error(`Denflix catalog HTTP ${res.status}`);
  }
  const data = (await res.json()) as DenflixPayload;
  const list = Array.isArray(data.channels) ? data.channels : [];
  const channels = list
    .map(normalizeChannel)
    .filter((c): c is DenflixChannel => Boolean(c));
  DENFLIX_STREAM_CATALOG = channels;
  return channels;
}
