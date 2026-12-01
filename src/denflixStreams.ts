/** Katalog TV dari https://denflix.net/tv (diekstrak untuk SitRoom). */
import type { TvStreamOption } from "./tvStreams";

export const DENFLIX_SOURCE_PAGE = "https://denflix.net/tv";

export const DENFLIX_STREAM_CATALOG: TvStreamOption[] = [
  {
    id: "dfx-ajwa-tv-1080p",
    label: "Ajwa TV (1080p)",
    hlsUrl: "http://ikitv.sqn.at:8000/play/a00j/index.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-al-wafa-tarim-720p",
    label: "Al Wafa Tarim (720p)",
    hlsUrl: "https://ammedia.siar.us/ammedia/live/playlist.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-al-bahjah-tv-1080p",
    label: "Al-Bahjah TV (1080p)",
    hlsUrl: "http://202.150.161.117:8000/play/AlBahjahTV",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-al-iman-tv-720p",
    label: "Al-Iman TV (720p)",
    hlsUrl: "https://tv.aliman.id/aliman/live.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-angel-tv-indonesia-720p",
    label: "Angel TV Indonesia (720p)",
    hlsUrl: "https://janya-digimix.akamaized.net/vglive-sk-234616/indonesia/ngrp:angelindonesia_all/playlist.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-antv-1080p",
    label: "ANTV (1080p)",
    hlsUrl: "https://d84q7nw4qf3j3.cloudfront.net/out/v1/0a6c6b1534444ab4bd903af8761e6747/index.mpd",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-astha-tv-1080p",
    label: "Astha TV (1080p)",
    hlsUrl: "https://hgmtv.com:2020/hls/asthalive/asthalive.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-astro-blitar-tv-720p",
    label: "Astro Blitar TV (720p)",
    hlsUrl: "https://5bf7b725107e5.streamlock.net/abtv/abtv/playlist.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-atambua-tv-720p",
    label: "Atambua TV (720p)",
    hlsUrl: "http://122.248.43.242:1935/ATAMBUATV/_definst_/myStream/playlist.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-balikpapan-tv-720p",
    label: "Balikpapan TV (720p)",
    hlsUrl: "http://122.248.43.242:1935/BALIKPAPANTV/_definst_/myStream/playlist.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-biznet-adventure-1080p",
    label: "Biznet Adventure (1080p)",
    hlsUrl: "http://livestream.biznetvideo.net/biznet_adventure/smil:adventure.smil/playlist.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-biznet-kids-1080p",
    label: "Biznet Kids (1080p)",
    hlsUrl: "http://livestream.biznetvideo.net/biznet_kids/smil:kids.smil/index.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-biznet-lifestyle-1080p",
    label: "Biznet Lifestyle (1080p)",
    hlsUrl: "http://livestream.biznetvideo.net/biznet_lifestyle/smil:lifestyle.smil/index.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-bn-channel-1080p",
    label: "BN Channel (1080p)",
    hlsUrl: "https://op-flashcon-digdayahd-1.dens.tv/h/h108/index.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-brtv-720p",
    label: "BRTV (720p)",
    hlsUrl: "https://5bf7b725107e5.streamlock.net/brtv/brtv/playlist.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-btv-indonesia-1080p",
    label: "BTV Indonesia (1080p)",
    hlsUrl: "https://lnd0t3b922.tenbytecdn.com/ta-sg1/90369cf5-6ac2-411d-b3d0-15fae10a2e2c/master.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-caruban-tv-1080p",
    label: "Caruban TV (1080p)",
    hlsUrl: "https://stream.carubantv.id/hls/0/stream.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-cnbc-indonesia-1080p",
    label: "CNBC Indonesia (1080p)",
    hlsUrl: "https://video.detik.com/livecnbc/smil:cnbctv/playlist.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-cnn-indonesia-1080p",
    label: "CNN Indonesia (1080p)",
    hlsUrl: "https://video.detik.com/livecnn/smil:cnntv/playlist.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-dhoho-tv-720p",
    label: "Dhoho TV (720p)",
    hlsUrl: "https://dhohotv.siar.us/dhohotv/live/playlist.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-efarina-tv-720p",
    label: "Efarina TV (720p)",
    hlsUrl: "https://live.efarinatv.com/hls/bgtaufikganteng.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-ficom-channel-720p",
    label: "Ficom Channel (720p)",
    hlsUrl: "https://v3.siar.us/ficomchannel/live/playlist.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-garuda-tv-1080p",
    label: "Garuda TV (1080p)",
    hlsUrl: "https://hgmtv.com:19360/garudatvlivestreaming/garudatvlivestreaming.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-gtv-1080p",
    label: "GTV (1080p)",
    hlsUrl: "https://allcutv.rctiplus.id/gtv2023.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-indonesiana-tv-720p",
    label: "Indonesiana TV (720p)",
    hlsUrl: "https://tvstreamcast.com/indonesiana.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-indosiar-1080p",
    label: "Indosiar (1080p)",
    hlsUrl: "https://xcpro.biz.id:443/play/dYV3B3XWN54ZV-b1bZJcnsM5HwvOUP-b6zZddY2tfdY",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-jawa-pos-tv-jakarta-720p",
    label: "Jawa Pos TV Jakarta (720p)",
    hlsUrl: "http://122.248.43.242:1935/JAWAPOSTVJKT/_definst_/myStream/playlist.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-jogja-istimewa-tv-720p",
    label: "Jogja Istimewa TV (720p)",
    hlsUrl: "http://103.255.15.222:1935/tv/jitv_720p/playlist.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-jtv-720p",
    label: "JTV (720p)",
    hlsUrl: "http://122.248.43.242:1935/JTVSURABAYA/_definst_/myStream/playlist.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-jtv-madiun-720p",
    label: "JTV Madiun (720p)",
    hlsUrl: "http://122.248.43.242:1935/JTVMADIUN/_definst_/myStream/playlist.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-kawanua-tv-720p",
    label: "Kawanua TV (720p)",
    hlsUrl: "http://122.248.43.242:1935/KAWANUATV/_definst_/myStream/playlist.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-kompas-tv-1080p",
    label: "Kompas TV (1080p)",
    hlsUrl: "https://op-flashcon-digdayahd-1.dens.tv/s/s104/index.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-ktv-720p",
    label: "KTV (720p)",
    hlsUrl: "https://flv.intechmedia.net/live/ch118.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-lingkar-tv-720p",
    label: "Lingkar TV (720p)",
    hlsUrl: "https://lingkartv.my.id/hls/lingkartv.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-madani-tv-720p",
    label: "Madani TV (720p)",
    hlsUrl: "https://stream.asianastream.com/madani/madanitv.smil/playlist.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-magna-channel-1080p",
    label: "Magna Channel (1080p)",
    hlsUrl: "https://edge.medcom.id/live-edge/smil:magna.smil/playlist.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-matrix-tv-yogyakarta-720p",
    label: "Matrix TV Yogyakarta (720p)",
    hlsUrl: "https://stream.matrixtv.id/hls/0/stream.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-mbg-tv-1080p",
    label: "MBG TV (1080p)",
    hlsUrl: "https://stream.convergen.co/mbg_stream/smil:mbStream.smil/playlist.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-mdtv-1080p",
    label: "MDTV (1080p)",
    hlsUrl: "https://op-flashcon-digdayahd-1.dens.tv/h/h223/02.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-metro-tv-1080p",
    label: "Metro TV (1080p)",
    hlsUrl: "https://edge.medcom.id/live-edge/smil:metro.smil/playlist.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-mgi-tv-720p",
    label: "MGI TV (720p)",
    hlsUrl: "https://tv.rodja.live/tasik/ngrp:mgitv_all/playlist.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-moji-1080p",
    label: "MOJI (1080p)",
    hlsUrl: "https://op-flashcon-digdayahd-1.dens.tv/h/h207/index.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-mqtv-720p",
    label: "MQTV (720p)",
    hlsUrl: "https://5bf7b725107e5.streamlock.net/mqtv/mqtv/chunklist_w1120365025.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-music-information-channel-720p",
    label: "Music Information Channel (720p)",
    hlsUrl: "https://mic.siar.us/mic/live/mic.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-my-kidz-720p",
    label: "My Kidz (720p)",
    hlsUrl: "https://cdn10jtedge.indihometv.com/atm/DASH/mykids/manifest.mpd",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-naajiya-tv-720p",
    label: "Naajiya TV (720p)",
    hlsUrl: "https://www.naajiyatv.com/live/livestream.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-nabawi-tv-720p",
    label: "Nabawi TV (720p)",
    hlsUrl: "http://202.150.161.117:8000/play/NabawiTV",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-nusantara-tv-1080p",
    label: "Nusantara TV (1080p)",
    hlsUrl: "https://nusantaratv.siar.us/nusantaratv/live/playlist.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-padang-tv-720p",
    label: "Padang TV (720p)",
    hlsUrl: "http://122.248.43.242:1935/PADANGTV/_definst_/myStream/playlist.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-pontv-720p",
    label: "PONTV (720p)",
    hlsUrl: "http://122.248.43.242:1935/PONTV/_definst_/myStream/playlist.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-rcti-1080p",
    label: "RCTI (1080p)",
    hlsUrl: "https://allcutv.rctiplus.id/rcti2023.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-rodjatv-720p",
    label: "RodjaTV (720p)",
    hlsUrl: "https://rodjatv.com/rodjatv/live.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-rri-net-1080p",
    label: "RRI Net (1080p)",
    hlsUrl: "https://private-streaming.rri.go.id/memfs/6f77c7b5-feb2-4935-9f89-e7e9fca0a54a.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-salam-tv-720p",
    label: "Salam TV (720p)",
    hlsUrl: "https://live.salamtelevisi.com/hls/0/stream.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-salira-tv-720p",
    label: "Salira TV (720p)",
    hlsUrl: "https://live.salira.tv/p/3870/hybrid/play.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-sangaji-tv-720p",
    label: "Sangaji TV (720p)",
    hlsUrl: "https://cdn.adyadigitalteknologi.com:8090/vod/relay.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-sctv-1080p",
    label: "SCTV (1080p)",
    hlsUrl: "https://d3b0v7fggu5zwm.cloudfront.net/out/v1/9e9aba7068ca4c7f8a73381bef5f8742/index.mpd",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-semarang-tv-720p",
    label: "Semarang TV (720p)",
    hlsUrl: "http://116.254.112.74/hls/cakralive.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
  {
    id: "dfx-smtv-sumedang-720p",
    label: "SMTV Sumedang (720p)",
    hlsUrl: "https://e.siar.us/live/smtv.m3u8",
    pageUrl: DENFLIX_SOURCE_PAGE,
  },
];

export function denflixDefaultSlotIds(count = 8): string[] {
  const ids = DENFLIX_STREAM_CATALOG.map((s) => s.id);
  if (!ids.length) return [];
  return Array.from({ length: count }, (_, i) => ids[i % ids.length]);
}

