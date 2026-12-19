import { describe, it, expect } from "vitest";
import {
  getCatalogRecords,
  getCatalogRecordById,
  filterCatalogRecords,
  getRecordGenres,
} from "../catalogService";

const catalogRecords = getCatalogRecords();

describe("catalogService", () => {
  describe("getCatalogRecords", () => {
    it("returns all catalog records", () => {
      const records = getCatalogRecords();
      expect(records).toEqual(catalogRecords);
      expect(records.length).toBeGreaterThan(0);
    });
  });

  describe("getCatalogRecordById", () => {
    it("returns the corresponding record when id exists", () => {
      const target = catalogRecords[0];
      const result = getCatalogRecordById(target.id);
      expect(result).toBeDefined();
      expect(result?.title).toBe(target.title);
      expect(result?.id).toBe(target.id);
    });

    it("returns undefined when id does not exist", () => {
      const result = getCatalogRecordById(99999);
      expect(result).toBeUndefined();
    });

    it("returns undefined when id is null", () => {
      const result = getCatalogRecordById(null);
      expect(result).toBeUndefined();
    });
  });

  describe("filterCatalogRecords", () => {
    const emptyFilters = {
      support: "",
      type: "",
      genre: "",
      period: "",
      trabajosGrado: false,
    };

    it("returns all records when query is empty and no filters are applied", () => {
      const results = filterCatalogRecords("", emptyFilters);
      expect(results).toHaveLength(catalogRecords.length);
    });

    it("filters records by title (case-insensitive and trimmed)", () => {
      const results = filterCatalogRecords("  trasluz  ", emptyFilters);
      expect(results.length).toBe(1);
      expect(results[0].title).toBe("Trasluz del Alma");
    });

    it("filters records by creator", () => {
      const results = filterCatalogRecords("BBC", emptyFilters);
      expect(results.length).toBe(1);
      expect(results[0].creator).toContain("BBC");
    });

    it("filters records by code", () => {
      const results = filterCatalogRecords("F_0001", emptyFilters);
      expect(results.length).toBe(1);
      expect(results[0].code).toBe("F_0001");
    });

    it("filters records by topics", () => {
      const results = filterCatalogRecords(
        "Animacion Experimental",
        emptyFilters,
      );
      expect(results.length).toBe(1);
      expect(results[0].topics).toContain("Animacion Experimental");
    });

    it("filters records by support filter", () => {
      const results = filterCatalogRecords("", {
        ...emptyFilters,
        support: "DVD",
      });
      expect(results.length).toBeGreaterThan(0);
      expect(results.every((r) => r.support === "DVD")).toBe(true);
    });

    it("filters records by type filter", () => {
      const results = filterCatalogRecords("", {
        ...emptyFilters,
        type: "Audiovisual",
      });
      expect(results.length).toBeGreaterThan(0);
      expect(results.every((r) => r.type === "Audiovisual")).toBe(true);
    });

    it("filters records by genre filter", () => {
      const results = filterCatalogRecords("", {
        ...emptyFilters,
        genre: "Documental",
      });
      expect(results.length).toBeGreaterThan(0);
      expect(
        results.every((r) => getRecordGenres(r).includes("Documental")),
      ).toBe(true);
    });

    it("groups records without a recognized theme as Otro", () => {
      const results = filterCatalogRecords("", {
        ...emptyFilters,
        genre: "Otro",
      });
      expect(results.length).toBeGreaterThan(0);
      expect(results.every((r) => getRecordGenres(r).includes("Otro"))).toBe(
        true,
      );
    });

    it("assigns multiple genres to records with several themes", () => {
      const record = catalogRecords.find(
        (r) =>
          (r.topics ?? []).some((topic) => /documental/i.test(topic)) &&
          (r.topics ?? []).some((topic) => /experimental/i.test(topic)),
      );
      expect(record).toBeDefined();
      expect(getRecordGenres(record!)).toEqual(
        expect.arrayContaining(["Documental", "Experimental"]),
      );
    });

    it("infers a genre from the synopsis when topics do not name one", () => {
      const record = catalogRecords.find(
        (r) =>
          (r.topics ?? []).length > 0 &&
          !getRecordGenres(r).includes("Otro") &&
          /documental/i.test(r.scope ?? ""),
      );
      expect(record).toBeDefined();
      expect(getRecordGenres(record!)).toContain("Documental");
      expect(getRecordGenres(record!)).not.toContain("Otro");

      const scopeOnly = {
        ...record!,
        topics: ["Desaparición forzada"],
        description: "",
      };
      expect(getRecordGenres(scopeOnly)).toEqual(["Documental"]);
    });

    it("filters records by period filter", () => {
      const results = filterCatalogRecords("", {
        ...emptyFilters,
        period: "1990",
      });
      expect(results.length).toBeGreaterThan(0);
      expect(results.every((r) => r.period === "1990")).toBe(true);
    });

    it("filters records by Trabajos de grado (serieSubserie TG_*)", () => {
      const results = filterCatalogRecords("", {
        ...emptyFilters,
        trabajosGrado: true,
      });
      expect(results.length).toBeGreaterThan(0);
      expect(
        results.every((r) =>
          r.serieSubserie?.trim().toUpperCase().startsWith("TG_"),
        ),
      ).toBe(true);
    });

    it("combines text search with multiple filters correctly", () => {
      const results = filterCatalogRecords("luz", {
        ...emptyFilters,
        support: "U-Matic",
        type: "Audiovisual",
        period: "1990",
      });
      expect(results.length).toBe(1);
      expect(results[0].code).toBe("UMS_0007");
    });

    it("returns empty array if no records match criteria", () => {
      const results = filterCatalogRecords(
        "nonexistent_term_xyz",
        emptyFilters,
      );
      expect(results).toHaveLength(0);
    });

    it("returns empty array when filter doesn't match query matches", () => {
      // "Trasluz" exists with U-Matic support, but not with DVD
      const results = filterCatalogRecords("Trasluz", {
        ...emptyFilters,
        support: "DVD",
      });
      expect(results).toHaveLength(0);
    });
  });
});
