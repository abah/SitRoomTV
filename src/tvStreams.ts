/** Sumber live YouTube untuk wall Monitoring TV Sitroom (8 slot). */
export type TvCategoryId =
  | "tvone"
  | "kompas"
  | "tvri"
  | "metro"
  | "cnn"
  | "garuda"
  | "nusantara"
  | "btv";

export interface TvStreamOption {
  id: string;
  label: string;
  /** videoId tetap (24 jam) — lebih andal untuk embed. */
  videoId?: string;
  /** Fallback: channel live_stream embed jika videoId kosong. */
  channelId?: string;
  /** HLS resmi dari situs stasiun (m3u8). */
  hlsUrl?: string;
  /** Iframe player resmi (bukan YouTube). */
  embedSrc?: string;
  /** Halaman resmi live. */
  pageUrl?: string;
  /** Grup/kategori (mis. katalog Denflix). */
  group?: string;
  /** URL cadangan bila sumber utama gagal. */
  altUrls?: string[];
}

export interface TvCategory {
  id: TvCategoryId;
  title: string;
  hint: string;
  options: TvStreamOption[];
}

/**
 * Katalog stream YouTube.
 * Satu stasiun bisa punya banyak entry (24 jam, channel live, event live)
 * supaya operator bisa ganti cepat jika satu link mati.
 */
export const TV_STREAM_CATALOG: TvStreamOption[] = [
  /* —— Metro TV (banyak live paralel) —— */
  {
    id: "metro-site",
    label: "Metro TV live (metrotvnews.com)",
    hlsUrl: "https://edge.medcom.id/live-edge/smil:metro.smil/playlist.m3u8",
    pageUrl: "https://www.metrotvnews.com/live",
    channelId: "UCzl0OrB3-ehunyotIQvK77A",
  },
  {
    id: "metro-bn",
    label: "Metro · BN Channel live",
    hlsUrl: "https://edge.medcom.id/live-edge/smil:bnch.smil/playlist.m3u8",
    pageUrl: "https://www.metrotvnews.com/live",
  },
  {
    id: "metro-dailymotion",
    label: "Metro TV live (Dailymotion)",
    embedSrc:
      "https://www.dailymotion.com/embed/video/k236ofBIxajxDiti8CY?autoPlay=1&mute=1&queue-enable=false",
    pageUrl: "https://www.metrotvnews.com/live",
  },
  {
    id: "metro-24jam",
    label: "Metro TV 24 jam",
    videoId: "tiIOHgDI3Ow",
    channelId: "UCzl0OrB3-ehunyotIQvK77A",
  },
  {
    id: "metro-channel",
    label: "Metro TV (channel live)",
    channelId: "UCzl0OrB3-ehunyotIQvK77A",
  },
  {
    id: "metro-bn-raker",
    label: "Metro · BN Raker Migran",
    videoId: "Biwok0-9CC0",
  },
  {
    id: "metro-bn-rdp",
    label: "Metro · BN RDP BGN",
    videoId: "8XsZXdOr1bo",
  },
  {
    id: "metro-lambe",
    label: "Metro · Lambe Politik",
    videoId: "ra6hRPiInLo",
  },

  /* —— TV One —— */
  {
    id: "tvone-24jam",
    label: "tvOne 24 jam",
    videoId: "rQJoEpzKkNk",
    channelId: "UCER4rvDnRBPr_ncYW4UCZjg",
  },
  {
    id: "tvone-channel",
    label: "tvOne (channel live)",
    channelId: "UCER4rvDnRBPr_ncYW4UCZjg",
  },

  /* —— Kompas TV (+ regional) —— */
  {
    id: "kompas-24jam",
    label: "Kompas TV 24 jam",
    videoId: "DOOrIxw5xOw",
    channelId: "UC0C-Hj5AjweeGNyAIHb--8g",
  },
  {
    id: "kompas-channel",
    label: "Kompas TV (channel live)",
    channelId: "UC0C-Hj5AjweeGNyAIHb--8g",
  },
  {
    id: "kompas-merauke",
    label: "Kompas TV Merauke",
    videoId: "ua-VsvGDAW4",
  },
  {
    id: "kompas-makassar",
    label: "Kompas TV Makassar",
    videoId: "msWaHnmgJXQ",
  },
  {
    id: "kompas-medan",
    label: "Kompas TV Medan",
    videoId: "19f9Vhwmzk8",
  },

  /* —— TVRI —— */
  {
    id: "tvri-site",
    label: "TVRI Nasional live (tvri.go.id)",
    hlsUrl:
      "https://ott-balancer.tvri.go.id/live/eds/Nasional/hls/Nasional.m3u8",
    pageUrl: "https://www.tvrinews.com/live",
    channelId: "UCyIMsCzDRm8_y_6wM26_PWQ",
  },
  {
    id: "tvri-sport",
    label: "TVRI Sport live",
    hlsUrl: "https://ott-balancer.tvri.go.id/live/eds/SportHD/hls/SportHD.m3u8",
    pageUrl: "https://www.tvrinews.com/live",
  },
  {
    id: "tvri-world",
    label: "TVRI World live",
    hlsUrl:
      "https://ott-balancer.tvri.go.id/live/eds/TVRIWorld/hls/TVRIWorld.m3u8",
    pageUrl: "https://www.tvrinews.com/live",
  },
  {
    id: "tvri-channel",
    label: "TVRI Nasional (channel live)",
    channelId: "UCyIMsCzDRm8_y_6wM26_PWQ",
  },

  /* —— CNN / CNBC / iNews / Sindo —— */
  {
    id: "cnnid-site",
    label: "CNN Indonesia live (transtv.co.id)",
    embedSrc:
      "https://www.cnnindonesia.com/tv/embed?ref=transmedia&smartautoplay=true",
    pageUrl: "https://www.transtv.co.id/live/cnn",
    channelId: "UCKII0Ml9S5wneKbHswmUrIQ",
  },
  {
    id: "cnnid-hls",
    label: "CNN Indonesia live (HLS resmi)",
    hlsUrl:
      "https://live.cnnindonesia.com/livecnn/smil:cnntv.smil/playlist.m3u8",
    pageUrl: "https://www.transtv.co.id/live/cnn",
  },
  {
    id: "cnnid-24jam",
    label: "CNN Indonesia 24 jam",
    videoId: "PDDOkUq33Sw",
    channelId: "UCKII0Ml9S5wneKbHswmUrIQ",
  },
  {
    id: "cnnid-channel",
    label: "CNN Indonesia (channel live)",
    channelId: "UCKII0Ml9S5wneKbHswmUrIQ",
  },
  {
    id: "cnbc-site",
    label: "CNBC Indonesia live (cnbcindonesia.com)",
    embedSrc:
      "https://www.cnbcindonesia.com/embed/tv?ref=transmedia&smartautoplay=true",
    pageUrl: "https://www.transtv.co.id/live/cnbc",
    channelId: "UCGN9JsnkvK05v2lnTI_-uGA",
  },
  {
    id: "cnbc-channel",
    label: "CNBC Indonesia (channel live)",
    channelId: "UCGN9JsnkvK05v2lnTI_-uGA",
  },
  {
    id: "inews-site",
    label: "iNews live (inews.id)",
    hlsUrl: "https://inews-linier.rctiplus.id/inews-sdi.m3u8",
    pageUrl: "https://tv.inews.id/streaming",
    channelId: "UCoSkllfpgmFHtbVK835QaQg",
  },
  {
    id: "inews-24jam",
    label: "iNews 24 jam",
    videoId: "5IGEHUxFhiU",
    channelId: "UCoSkllfpgmFHtbVK835QaQg",
  },
  {
    id: "inews-24jam-alt",
    label: "iNews 24 jam (cadangan YouTube)",
    videoId: "WHTPYAvakTg",
    channelId: "UCoSkllfpgmFHtbVK835QaQg",
  },
  {
    id: "inews-channel",
    label: "iNews (channel live)",
    channelId: "UCoSkllfpgmFHtbVK835QaQg",
  },
  {
    id: "inews-siaga",
    label: "iNews Room · Siaga gunung api",
    videoId: "RXPOmDvN7wU",
  },
  {
    id: "inews-krakatau",
    label: "iNews · Erupsi Anak Krakatau",
    videoId: "VVuJcuZNv3A",
  },
  {
    id: "inews-sumut",
    label: "iNews Sumut",
    videoId: "rTNOg9B2Ie4",
  },
  {
    id: "inews-jatim",
    label: "iNews Jatim",
    videoId: "rRFtxo6GQfg",
  },
  {
    id: "sindo-24jam",
    label: "SINDOnews 24 jam",
    videoId: "z31jg2THbWM",
  },

  /* —— Stasiun nasional lain —— */
  {
    id: "transtv-site",
    label: "Trans TV live (transtv.co.id)",
    embedSrc: "https://player.gliacloud.com/player/transtv_desktop",
    pageUrl: "https://www.transtv.co.id/live",
    channelId: "UCkqe8Ls9iPz9bvurmyn2-8g",
  },
  {
    id: "transtv-channel",
    label: "Trans TV (channel live)",
    channelId: "UCkqe8Ls9iPz9bvurmyn2-8g",
  },
  {
    id: "trans7-site",
    label: "Trans7 live (sevenhub)",
    embedSrc: "https://geo.dailymotion.com/player/x15a7g.html?video=x8qckyq",
    pageUrl: "https://sevenhub.id/live",
    channelId: "UCXZuKhvf6ZdLpqHMuXSC0Fw",
  },
  {
    id: "trans7-channel",
    label: "Trans7 (channel live)",
    channelId: "UCXZuKhvf6ZdLpqHMuXSC0Fw",
  },
  {
    id: "rtv-site",
    label: "RTV live (rtv.co.id)",
    hlsUrl: "https://rtvstream.rtv.co.id:4555/hls/rtv.m3u8",
    pageUrl: "https://www.rtv.co.id/live",
    channelId: "UCsV-avwwNbEYj1n-50Yc3Ww",
  },
  {
    id: "rtv-channel",
    label: "RTV (channel live)",
    channelId: "UCsV-avwwNbEYj1n-50Yc3Ww",
  },
  {
    id: "sctv-channel",
    label: "SCTV (channel live)",
    channelId: "UC_vsErcsq56hOscPHkG-aVw",
    pageUrl: "https://www.sctv.co.id/live-streaming/",
  },
  {
    id: "indosiar-channel",
    label: "Indosiar (channel live)",
    channelId: "UCeUvyuICGKXlY2NIumkENTg",
    pageUrl: "https://www.indosiar.com",
  },
  {
    id: "mnctv-channel",
    label: "MNCTV (channel live)",
    channelId: "UCA-KYOJLhC9IbgwiMp5zE4A",
    pageUrl: "https://www.mnctv.com",
  },
  {
    id: "gtv-channel",
    label: "GTV (channel live)",
    channelId: "UCfG29KZj9yypasZdnZdvBBg",
  },
  {
    id: "antv-channel",
    label: "ANTV (channel live)",
    channelId: "UChNjP_RwlPLddHobTzAJ8PA",
    pageUrl: "https://www.antvklik.com/live",
  },
  {
    id: "net-channel",
    label: "NET. (channel live)",
    channelId: "UCQx5X1KShGwuQVPk3aOp-GA",
    pageUrl: "https://www.netmedia.co.id/live-streaming",
  },
  {
    id: "rcti-channel",
    label: "RCTI (channel live)",
    channelId: "UCzTsWuCdVP_vehWyGwPcS3Q",
    pageUrl: "https://www.rctiplus.com/tv/rcti",
  },

  /* —— Garuda TV / Nusantara TV / BTV —— */
  {
    id: "garuda-site",
    label: "Garuda TV live (garuda.tv)",
    hlsUrl:
      "https://hgmtv.com:2020/hls/garudatvlivestreaming/garudatvlivestreaming.m3u8",
    pageUrl: "https://garuda.tv/live/",
    channelId: "UCmXp0n4Oq8DGzjRZj3EvG4Q",
  },
  {
    id: "garuda-site-alt",
    label: "Garuda TV live (cadangan HLS)",
    hlsUrl:
      "https://hgmtv.com:19360/garudatvlivestreaming/garudatvlivestreaming.m3u8",
    pageUrl: "https://garuda.tv/live/",
  },
  {
    id: "btv-site",
    label: "BTV live (btv.id)",
    hlsUrl:
      "https://lnd0t3b922.tenbytecdn.com/ta-sg1/90369cf5-6ac2-411d-b3d0-15fae10a2e2c/720p/index.m3u8",
    pageUrl: "https://www.beritasatu.com/btv-live-streaming",
    channelId: "UCo6NXGgBiaXcvdF2vHXGB4A",
  },
  {
    id: "garuda-live",
    label: "Garuda TV live",
    videoId: "6k9nOc6RuXY",
    channelId: "UCmXp0n4Oq8DGzjRZj3EvG4Q",
  },
  {
    id: "garuda-breaking",
    label: "Garuda TV · Breaking News",
    videoId: "cAhGxenukeo",
  },
  {
    id: "garuda-halim",
    label: "Garuda TV · Halim / Krakatau",
    videoId: "yXyAjwi7dHo",
  },
  {
    id: "garuda-channel",
    label: "Garuda TV (channel live)",
    channelId: "UCmXp0n4Oq8DGzjRZj3EvG4Q",
  },
  {
    id: "nusantara-live",
    label: "Nusantara TV live",
    videoId: "OP9MloieXYw",
    channelId: "UCAMpZJJNQPZ6q7ZYKJV1igQ",
  },
  {
    id: "nusantara-krakatau",
    label: "Nusantara · Erupsi Anak Krakatau",
    videoId: "8ndkO6gEeaQ",
  },
  {
    id: "nusantara-ratas",
    label: "Nusantara · Ratas Bencana",
    videoId: "FqZ3Z874T5I",
  },
  {
    id: "nusantara-suara",
    label: "Nusantara · Suara Nusantara",
    videoId: "XSSw7jUJFpc",
  },
  {
    id: "nusantara-channel",
    label: "Nusantara TV (channel live)",
    channelId: "UCAMpZJJNQPZ6q7ZYKJV1igQ",
  },
  {
    id: "btv-live",
    label: "BTV live (YouTube)",
    videoId: "4yPo5lJ0prA",
    channelId: "UCo6NXGgBiaXcvdF2vHXGB4A",
  },
  {
    id: "btv-live-arah",
    label: "BTV live · Arah Baru Informasi",
    videoId: "bWS6nvXQUlM",
    channelId: "UCo6NXGgBiaXcvdF2vHXGB4A",
  },
  {
    id: "btv-krakatau",
    label: "BTV · Breaking Krakatau",
    videoId: "Ocl-8-xlGZc",
  },
  {
    id: "btv-dampak",
    label: "BTV · Dampak Erupsi",
    videoId: "1lrIncJ8szQ",
  },
  {
    id: "btv-channel",
    label: "BTV (channel live)",
    channelId: "UCo6NXGgBiaXcvdF2vHXGB4A",
  },
  {
    id: "beritasatu-breaking",
    label: "BeritaSatu · Breaking News",
    videoId: "UYFL-2TPfWw",
    channelId: "UCqLsfkQSM0yfyGvONAGWd3Q",
  },
  {
    id: "beritasatu-channel",
    label: "BeritaSatu (channel live)",
    channelId: "UCqLsfkQSM0yfyGvONAGWd3Q",
  },

  /* —— Internasional —— */
  {
    id: "aje-hls",
    label: "Al Jazeera English (HLS)",
    hlsUrl: "https://live-hls-web-aje-fa.getaj.net/AJE/01.m3u8",
    pageUrl: "https://www.aljazeera.com/live",
    channelId: "UCNye-wNBqNL5ZzHSJj3l8Bg",
  },
  {
    id: "aje",
    label: "Al Jazeera English (YouTube)",
    videoId: "gCNeDWCI0vo",
    channelId: "UCNye-wNBqNL5ZzHSJj3l8Bg",
  },
  {
    id: "bbc-hls",
    label: "BBC News (HLS)",
    hlsUrl:
      "https://vs-hls-push-ww-live.akamaized.net/x=4/i=urn:bbc:pips:service:bbc_news_channel_hd/iptv_hd_abr_v1.m3u8",
    pageUrl: "https://www.bbc.com/news",
    channelId: "UC16niRr50-MSBwiO3YDb3RA",
  },
  {
    id: "bbc-channel",
    label: "BBC News (channel live)",
    channelId: "UC16niRr50-MSBwiO3YDb3RA",
  },
  {
    id: "cna-hls",
    label: "CNA Singapore (HLS)",
    hlsUrl:
      "https://d2e1asnsl7br7b.cloudfront.net/7782e205e72f43aeb4a48ec97f66ebbe/index.m3u8",
    pageUrl: "https://www.channelnewsasia.com/watch",
    channelId: "UC83jt4dlz1Gjl58fzQrrKZg",
  },
  {
    id: "cna-channel",
    label: "CNA (channel live)",
    channelId: "UC83jt4dlz1Gjl58fzQrrKZg",
  },
  {
    id: "dw-hls",
    label: "DW News (HLS)",
    hlsUrl:
      "https://dwamdstream102.akamaized.net/hls/live/2015525/dwstream102/master.m3u8",
    pageUrl: "https://www.dw.com/en/live-tv/s-10082509",
    channelId: "UCknLrEdhRCp1aegoBwRoMZQ",
  },
  {
    id: "dw",
    label: "DW News (YouTube)",
    videoId: "LuKwFajn37U",
    channelId: "UCknLrEdhRCp1aegoBwRoMZQ",
  },
  {
    id: "france24-hls",
    label: "France 24 English (HLS)",
    hlsUrl: "https://static.france24.com/live/F24_EN_LO_HLS/live_web.m3u8",
    pageUrl: "https://www.france24.com/en/live",
    channelId: "UCQfwfsi5VrQ8yKZ-UWmAEFg",
  },
  {
    id: "france24",
    label: "France 24 (YouTube)",
    videoId: "Ap-UM1O9RBU",
    channelId: "UCQfwfsi5VrQ8yKZ-UWmAEFg",
  },
  {
    id: "bloomberg-hls",
    label: "Bloomberg TV (HLS)",
    hlsUrl: "https://bloomberg.com/media-manifest/streams/us.m3u8",
    pageUrl: "https://www.bloomberg.com/live",
    channelId: "UCdK2BueKxC9VxXh7e1Ne4oQ",
  },
  {
    id: "bloomberg-channel",
    label: "Bloomberg (channel live)",
    channelId: "UCdK2BueKxC9VxXh7e1Ne4oQ",
  },
  {
    id: "trt-hls",
    label: "TRT World (HLS)",
    hlsUrl: "https://tv-trtworld.medya.trt.com.tr/master.m3u8",
    pageUrl: "https://www.trtworld.com/video",
    channelId: "UC7fWeaHhqgM4Ry-RMpM2YYw",
  },
  {
    id: "trt-channel",
    label: "TRT World (channel live)",
    channelId: "UC7fWeaHhqgM4Ry-RMpM2YYw",
  },
  {
    id: "arirang-hls",
    label: "Arirang TV (HLS)",
    hlsUrl:
      "https://amdlive-ch01-ctnd-com.akamaized.net/arirang_1ch/smil:arirang_1ch.smil/playlist.m3u8",
    pageUrl: "https://www.arirang.com/live",
    channelId: "UCCW7Z4RTTQoFix1dvn0D3LA",
  },
  {
    id: "arirang-channel",
    label: "Arirang (channel live)",
    channelId: "UCCW7Z4RTTQoFix1dvn0D3LA",
  },
  {
    id: "cgtn-hls",
    label: "CGTN English (HLS)",
    hlsUrl: "https://news.cgtn.com/resource/live/english/cgtn-news.m3u8",
    pageUrl: "https://www.cgtn.com/tv",
    channelId: "UCgrNz-aDmcr2uuto8_DL2jg",
  },
  {
    id: "cgtn-channel",
    label: "CGTN (channel live)",
    channelId: "UCgrNz-aDmcr2uuto8_DL2jg",
  },
  {
    id: "cbsn-hls",
    label: "CBS News 24/7 (HLS)",
    hlsUrl:
      "https://cbsn-us.cbsnstream.cbsnews.com/out/v1/55a8648e8f134e82a470f83d562deeca/master.m3u8",
    pageUrl: "https://www.cbsnews.com/live/",
    channelId: "UC8p1vwvWtl6T73JiExfWs1g",
  },
  {
    id: "cbs-channel",
    label: "CBS News (channel live)",
    channelId: "UC8p1vwvWtl6T73JiExfWs1g",
  },
  {
    id: "fox-weather-hls",
    label: "Fox Weather (HLS)",
    hlsUrl: "https://247wlive.foxweather.com/stream/index.m3u8",
    pageUrl: "https://www.foxweather.com/live",
  },
  {
    id: "nhk-channel",
    label: "NHK World-Japan (channel live)",
    channelId: "UCSPEjw8F2nQDtmUKPFNF7_A",
    pageUrl: "https://www3.nhk.or.jp/nhkworld/",
  },
  {
    id: "abc-us-channel",
    label: "ABC News (channel live)",
    channelId: "UCBi2mrWuNuyYy4gbM6fU18Q",
  },
  {
    id: "sky",
    label: "Sky News",
    videoId: "YDvsBbKfLPA",
    channelId: "UCoMdktPbMcKghW4a1tJxQxg",
  },
  {
    id: "euronews",
    label: "Euronews",
    videoId: "pykpO5kQJ98",
    channelId: "UCSrZ3UV4jMd8ug_E7HjWMsQ",
  },
];

/** Susun opsi: preferred dulu, lalu sisa katalog (tanpa duplikat). */
function optionsWithDefaults(...preferredIds: string[]): TvStreamOption[] {
  const byId = new Map(TV_STREAM_CATALOG.map((s) => [s.id, s]));
  const preferred = preferredIds
    .map((id) => byId.get(id))
    .filter((s): s is TvStreamOption => Boolean(s));
  const rest = TV_STREAM_CATALOG.filter((s) => !preferredIds.includes(s.id));
  return [...preferred, ...rest];
}

/**
 * 8 slot wall — Garuda / Nusantara / BTV mengganti slot extra.
 * Tiap menu tetap punya banyak opsi cadangan.
 */
export const TV_CATEGORIES: TvCategory[] = [
  {
    id: "tvone",
    title: "TV One",
    hint: "Nasional + internasional · ganti jika mati",
    options: optionsWithDefaults(
      "tvone-24jam",
      "tvone-channel",
      "cnnid-site",
      "kompas-24jam",
      "metro-site",
      "inews-site",
      "cnbc-site",
      "aje-hls",
      "bbc-hls",
      "cna-hls",
    ),
  },
  {
    id: "kompas",
    title: "Kompas TV",
    hint: "Nasional + regional · ganti jika mati",
    options: optionsWithDefaults(
      "kompas-24jam",
      "kompas-channel",
      "kompas-merauke",
      "kompas-makassar",
      "kompas-medan",
      "transtv-site",
      "trans7-site",
      "rtv-site",
      "cnnid-site",
      "tvone-24jam",
      "metro-site",
    ),
  },
  {
    id: "tvri",
    title: "TVRI",
    hint: "TVRI resmi + cadangan nasional",
    options: optionsWithDefaults(
      "tvri-site",
      "tvri-sport",
      "tvri-world",
      "tvri-channel",
      "rtv-site",
      "kompas-24jam",
      "metro-site",
      "tvone-24jam",
      "cnnid-site",
      "inews-site",
    ),
  },
  {
    id: "metro",
    title: "MetroTV",
    hint: "Metro resmi + stasiun nasional lain",
    options: optionsWithDefaults(
      "metro-site",
      "metro-bn",
      "metro-dailymotion",
      "metro-channel",
      "metro-24jam",
      "sctv-channel",
      "indosiar-channel",
      "mnctv-channel",
      "gtv-channel",
      "antv-channel",
      "net-channel",
      "rcti-channel",
      "cnnid-site",
      "cnbc-site",
    ),
  },
  {
    id: "cnn",
    title: "CNN Indonesia",
    hint: "CNN / CNBC / iNews + internasional",
    options: optionsWithDefaults(
      "cnnid-site",
      "cnnid-hls",
      "cnbc-site",
      "inews-site",
      "cnnid-24jam",
      "cnnid-channel",
      "cnbc-channel",
      "inews-24jam",
      "aje-hls",
      "bbc-hls",
      "cna-hls",
      "dw-hls",
      "france24-hls",
      "bloomberg-hls",
    ),
  },
  {
    id: "garuda",
    title: "Garuda TV",
    hint: "Garuda + Trans / RTV · ganti jika mati",
    options: optionsWithDefaults(
      "garuda-site",
      "garuda-site-alt",
      "transtv-site",
      "trans7-site",
      "rtv-site",
      "garuda-channel",
      "garuda-live",
      "cnnid-site",
      "metro-site",
      "kompas-24jam",
      "tvone-24jam",
    ),
  },
  {
    id: "nusantara",
    title: "Nusantara TV",
    hint: "Nusantara + internasional · ganti jika mati",
    options: optionsWithDefaults(
      "nusantara-live",
      "nusantara-channel",
      "aje-hls",
      "bbc-hls",
      "cna-hls",
      "dw-hls",
      "france24-hls",
      "trt-hls",
      "arirang-hls",
      "cgtn-hls",
      "bloomberg-hls",
      "cbsn-hls",
      "nhk-channel",
      "sky",
      "euronews",
    ),
  },
  {
    id: "btv",
    title: "BTV",
    hint: "BTV + BeritaSatu + internasional",
    options: optionsWithDefaults(
      "btv-site",
      "btv-live",
      "btv-channel",
      "beritasatu-breaking",
      "beritasatu-channel",
      "cnbc-site",
      "cnnid-site",
      "aje-hls",
      "bbc-hls",
      "cna-hls",
      "dw-hls",
      "france24-hls",
      "bloomberg-hls",
      "cbsn-hls",
      "fox-weather-hls",
    ),
  },
];

export const CUSTOM_STREAM_ID = "custom";

export function optionById(id: string): TvStreamOption {
  if (id === CUSTOM_STREAM_ID) {
    return { id: CUSTOM_STREAM_ID, label: "URL manual" };
  }
  return (
    TV_STREAM_CATALOG.find((o) => o.id === id) ?? TV_STREAM_CATALOG[0]
  );
}

/** Tempel YouTube, .m3u8, atau URL embed/player resmi. */
export function parseManualUrl(raw: string): TvStreamOption | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  let url: URL;
  try {
    url = new URL(trimmed);
  } catch {
    try {
      url = new URL(`https://${trimmed}`);
    } catch {
      return null;
    }
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return null;

  const host = url.hostname.replace(/^www\./, "").toLowerCase();
  const youtube =
    host === "youtube.com" ||
    host === "m.youtube.com" ||
    host === "youtu.be" ||
    host === "youtube-nocookie.com";
  if (youtube) {
    const live = url.pathname.match(/^\/live\/([\w-]{6,})/);
    const embed = url.pathname.match(/^\/embed\/([\w-]{6,})/);
    const short = host === "youtu.be" ? url.pathname.replace(/^\//, "").split("/")[0] : "";
    const videoId =
      url.searchParams.get("v") || live?.[1] || embed?.[1] || short || "";
    if (videoId) {
      return {
        id: CUSTOM_STREAM_ID,
        label: `YouTube · ${videoId}`,
        videoId,
        pageUrl: url.toString(),
      };
    }
    const channelId =
      url.searchParams.get("channel") ||
      url.pathname.match(/^\/channel\/(UC[\w-]+)/)?.[1];
    if (channelId) {
      return {
        id: CUSTOM_STREAM_ID,
        label: "YouTube channel live",
        channelId,
        pageUrl: url.toString(),
      };
    }
  }

  const path = `${url.pathname}${url.search}`.toLowerCase();
  if (path.includes(".m3u8")) {
    return {
      id: CUSTOM_STREAM_ID,
      label: `HLS · ${url.hostname}`,
      hlsUrl: url.toString(),
      pageUrl: url.toString(),
    };
  }

  return {
    id: CUSTOM_STREAM_ID,
    label: `Embed · ${url.hostname}`,
    embedSrc: url.toString(),
    pageUrl: url.toString(),
  };
}

export function defaultSlotStreamIds(): string[] {
  return TV_CATEGORIES.map((c) => c.options[0]?.id ?? TV_STREAM_CATALOG[0].id);
}

export function nextCatalogOptionId(currentId: string): string {
  const list = TV_STREAM_CATALOG.filter((o) => o.id !== CUSTOM_STREAM_ID);
  if (!list.length) return currentId;
  const idx = list.findIndex((o) => o.id === currentId);
  const next = list[(idx + 1) % list.length];
  return next?.id ?? list[0].id;
}

export function emptyPlayingSlots(count = TV_CATEGORIES.length): boolean[] {
  return Array.from({ length: count }, () => false);
}

export function embedUrl(opt: TvStreamOption, autoplay: boolean): string {
  if (opt.hlsUrl) return opt.hlsUrl;
  if (opt.embedSrc) return opt.embedSrc;
  const params = new URLSearchParams({
    autoplay: autoplay ? "1" : "0",
    mute: "1",
    rel: "0",
    modestbranding: "1",
    playsinline: "1",
  });
  if (opt.videoId) {
    return `https://www.youtube.com/embed/${opt.videoId}?${params}`;
  }
  if (opt.channelId) {
    return `https://www.youtube.com/embed/live_stream?channel=${opt.channelId}&${params}`;
  }
  return "";
}

export function watchUrl(opt: TvStreamOption): string {
  if (opt.pageUrl) return opt.pageUrl;
  if (opt.embedSrc) return opt.embedSrc;
  if (opt.videoId) return `https://www.youtube.com/watch?v=${opt.videoId}`;
  if (opt.channelId) return `https://www.youtube.com/channel/${opt.channelId}/live`;
  if (opt.hlsUrl) return opt.hlsUrl;
  return "https://www.youtube.com";
}

export function isHlsOption(opt: TvStreamOption): boolean {
  return Boolean(opt.hlsUrl);
}

export function openSourceLabel(opt: TvStreamOption): string {
  if (opt.id === CUSTOM_STREAM_ID) return "Buka URL";
  if (opt.pageUrl || opt.hlsUrl || opt.embedSrc) return "Buka situs resmi";
  return "Buka di YouTube";
}
