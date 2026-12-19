import type { CatalogRecord } from "../../types/catalog";
import betacamImage from "../../assets/images/taller-consulta-archivo.jpeg";
import betamaxImage from "../../assets/images/coleccion-peliculas-dvd.jpeg";
import dvdImage from "../../assets/images/casetes-vhs-sony.jpeg";
import filmicoImage from "../../assets/images/coleccion-discos-vinilo.jpeg";
import miniDvImage from "../../assets/images/archivo-cajas-cintas.jpeg";
import uMaticImage from "../../assets/images/cassette-beta.jpeg";
import vhsImage from "../../assets/images/coleccion-cintas-vhs.jpeg";

export type RecordImage = {
  src: string;
  label: string;
};

const images = {
  betacam: { src: betacamImage, label: "Betacam" },
  betamax: { src: betamaxImage, label: "Betamax" },
  dvd: { src: dvdImage, label: "DVD" },
  filmico: { src: filmicoImage, label: "Fílmico" },
  miniDv: { src: miniDvImage, label: "Mini DV" },
  uMatic: { src: uMaticImage, label: "U-Matic" },
  vhs: { src: vhsImage, label: "VHS" },
} satisfies Record<string, RecordImage>;

const fallback = images.miniDv;

const formatPatterns: Array<{ tokens: string[]; image: RecordImage }> = [
  { tokens: ["u-matic", "umatic", "u matic", "3/4"], image: images.uMatic },
  { tokens: ["betacam"], image: images.betacam },
  { tokens: ["betamax", "beta"], image: images.betamax },
  { tokens: ["dvd"], image: images.dvd },
  { tokens: ["vhs"], image: images.vhs },
  {
    tokens: ["minidv", "mini dv", "dvcam", "digital", "1/4", "dv"],
    image: images.miniDv,
  },
  {
    tokens: ["filmico", "filmic", "celuloide", "optico", "16mm", "8mm", "35mm"],
    image: images.filmico,
  },
];

const normalize = (value: string): string =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/¾/g, "3/4")
    .replace(/¼/g, "1/4")
    .toLowerCase();

const codeAliases: Record<string, string> = {
  um: "u-matic",
  ums: "u-matic",
  f: "filmico",
  dv: "minidv",
  dvcam: "dvcam",
  dvd: "dvd",
  vhs: "vhs",
  betacam: "betacam",
  beta: "betamax",
};

const normalizeCode = (code: string | undefined): string | null => {
  if (!code) return null;
  const match = code
    .trim()
    .match(/^(ums?|dv|dvcam|dvd|vhs|f|betacam|beta)[-_\s]/i);
  return match ? (codeAliases[normalize(match[1])] ?? null) : null;
};

export const getRecordImage = (
  record: Pick<CatalogRecord, "support" | "format" | "sourceSupport" | "code">,
): RecordImage => {
  const parts = [
    record.support,
    record.format,
    record.sourceSupport,
    normalizeCode(record.code),
  ].filter((part): part is string => Boolean(part));
  const haystack = normalize(parts.join(" "));

  for (const { tokens, image } of formatPatterns) {
    if (tokens.some((token) => haystack.includes(token))) {
      return image;
    }
  }

  return fallback;
};
