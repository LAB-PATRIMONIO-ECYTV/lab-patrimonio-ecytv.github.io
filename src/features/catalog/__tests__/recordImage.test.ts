import { describe, it, expect } from "vitest";
import { getRecordImage } from "../recordImage";
import type { CatalogRecord } from "../../../types/catalog";
import betacamImage from "../../../assets/images/taller-consulta-archivo.jpeg";
import betamaxImage from "../../../assets/images/coleccion-peliculas-dvd.jpeg";
import dvdImage from "../../../assets/images/casetes-vhs-sony.jpeg";
import filmicoImage from "../../../assets/images/coleccion-discos-vinilo.jpeg";
import miniDvImage from "../../../assets/images/archivo-cajas-cintas.jpeg";
import uMaticImage from "../../../assets/images/cassette-beta.jpeg";
import vhsImage from "../../../assets/images/coleccion-cintas-vhs.jpeg";

const record = (values: Partial<CatalogRecord> = {}): CatalogRecord => ({
  id: 1,
  code: "DIG_0001",
  title: "Registro",
  creator: "Autor",
  type: "Audiovisual",
  support: "Digital",
  year: 2000,
  period: "2000",
  duration: "10 min",
  language: "Español",
  format: "",
  description: "Descripción",
  topics: [],
  ...values,
});

describe("getRecordImage", () => {
  it("maps the repository images to their original format names", () => {
    const cases = [
      {
        values: { support: "VHS", format: "VHS", code: "VHS_0001" },
        src: vhsImage,
        label: "VHS",
      },
      {
        values: { support: "DVD", format: "DVD", code: "DVD_0001" },
        src: dvdImage,
        label: "DVD",
      },
      {
        values: { support: "Filmico", format: "16mm", code: "F_0001" },
        src: filmicoImage,
        label: "Fílmico",
      },
      {
        values: { support: "U-Matic", format: "3/4", code: "UM_0001" },
        src: uMaticImage,
        label: "U-Matic",
      },
      {
        values: { support: "DVCAM", format: "1/4", code: "DVCAM_0001" },
        src: miniDvImage,
        label: "Mini DV",
      },
      {
        values: { support: "Digital", format: "", code: "DIG_0001" },
        src: miniDvImage,
        label: "Mini DV",
      },
      {
        values: { support: "Betacam", code: "BETACAM_0001" },
        src: betacamImage,
        label: "Betacam",
      },
      {
        values: { support: "Beta", code: "BETA_0001" },
        src: betamaxImage,
        label: "Betamax",
      },
    ];

    cases.forEach(({ values, src, label }) => {
      expect(getRecordImage(record(values))).toEqual({ src, label });
    });
  });

  it("uses the format when the support is generic", () => {
    expect(
      getRecordImage(record({ support: "Digital", format: "DVD" })).label,
    ).toBe("DVD");
  });

  it("falls back to the Mini DV image for unknown formats", () => {
    expect(getRecordImage(record({ support: "Otro", format: "" })).src).toBe(
      miniDvImage,
    );
  });
});
