#!/usr/bin/env node
/**
 * Build public/denflix-channels.json from Denflix IPTV playlist.
 * Source: https://denflix.net/tv/populer-indonesia.m3u (~ribuan channel).
 */
import { writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const PLAYLIST = "https://denflix.net/tv/populer-indonesia.m3u";
const FALLBACKS = "https://denflix.net/tv/fallbacks.json";
const OUT = resolve(ROOT, "public/denflix-channels.json");

function slug(s) {
  const t = String(s)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return (t || "ch").slice(0, 48);
}

function parseM3u(text) {
  const lines = text.split(/\r?\n/);
  const channels = [];
  let cur = null;
  for (const line of lines) {
    const s = line.trim();
    if (s.startsWith("#EXTINF:")) {
      const name = s.includes(",") ? s.split(",").slice(1).join(",").trim() : "Unknown";
      const attrs = Object.fromEntries(
        [...s.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]),
      );
      cur = {
        name,
        group: attrs["group-title"] || "",
        urls: [],
      };
      channels.push(cur);
      continue;
    }
    if (!cur) continue;
    if (s.startsWith("#EXTSRC:")) {
      const u = s.slice("#EXTSRC:".length).trim();
      if (u) cur.urls.push(u);
      continue;
    }
    if (s && !s.startsWith("#")) {
      cur.urls.unshift(s);
    }
  }
  return channels;
}

async function main() {
  const [m3uRes, fbRes] = await Promise.all([
    fetch(PLAYLIST, { cache: "no-cache" }),
    fetch(FALLBACKS, { cache: "no-cache" }).catch(() => null),
  ]);
  if (!m3uRes.ok) {
    throw new Error(`playlist HTTP ${m3uRes.status}`);
  }
  const text = await m3uRes.text();
  let fallbacks = {};
  if (fbRes?.ok) {
    try {
      fallbacks = await fbRes.json();
    } catch {
      fallbacks = {};
    }
  }

  const parsed = parseM3u(text);
  const seen = new Set();
  const out = [];

  for (const c of parsed) {
    const urls = [];
    for (const u of c.urls) {
      if (fallbacks[u]) {
        for (const alt of fallbacks[u]) {
          if (!urls.includes(alt)) urls.push(alt);
        }
      }
      if ((u.startsWith("http://") || u.startsWith("https://")) && !urls.includes(u)) {
        urls.push(u);
      }
    }
    const playable = urls.filter((u) => !u.toLowerCase().includes(".mpd"));
    const primary = playable.length ? playable : urls;
    if (!primary.length) continue;

    const base = slug(c.name);
    let id = `dfx-${base}`;
    let n = 2;
    while (seen.has(id)) {
      id = `dfx-${base}-${n}`;
      n += 1;
    }
    seen.add(id);

    const item = {
      id,
      label: c.name,
      hlsUrl: primary[0],
      pageUrl: "https://denflix.net/tv",
    };
    if (c.group) item.group = c.group.replaceAll(";", " · ");
    if (primary.length > 1) item.altUrls = primary.slice(1, 4);
    out.push(item);
  }

  out.sort((a, b) => {
    const ai = a.group?.startsWith("Indonesia") ? 0 : 1;
    const bi = b.group?.startsWith("Indonesia") ? 0 : 1;
    if (ai !== bi) return ai - bi;
    return a.label.localeCompare(b.label, "id");
  });

  const payload = {
    source: PLAYLIST,
    count: out.length,
    builtAt: new Date().toISOString(),
    channels: out,
  };
  writeFileSync(OUT, JSON.stringify(payload), "utf8");
  console.log(`Wrote ${out.length} channels → ${OUT}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
