import { describe, it, expect } from "vitest";
import recordsData from "../data/records.json";
import {
  getCatalogRecordErrors,
  validateCatalogRecords,
} from "../catalogValidation";
import {
  filterCatalogRecords,
  getCatalogRecordById,
  getCatalogRecords,
} from "../catalogService";
import type { CatalogFilters } from "../../../types/catalog";

const emptyFilters: CatalogFilters = {
  support: "",
  type: "",
  genre: "",
  period: "",
  trabajosGrado: false,
};

describe("catalog dataset", () => {
  it("loads the JSON dataset as an array of records", () => {
    expect(Array.isArray(recordsData)).toBe(true);
    expect(recordsData.length).toBeGreaterThan(0);
  });

  it("preserves every original record and its identifiers", () => {
    const ids = recordsData.map((record) => record.id);
    const codes = recordsData.map((record) => record.code);

    expect(ids.every((id) => typeof id === "number")).toBe(true);
    expect(
      codes.every((code) => typeof code === "string" && code.length > 0),
    ).toBe(true);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("validates every record against the catalog schema", () => {
    const { issues } = validateCatalogRecords(recordsData);

    expect(issues).toHaveLength(0);
    expect(
      recordsData.every(
        (record) => getCatalogRecordErrors(record).length === 0,
      ),
    ).toBe(true);
  });

  it("keeps record identifiers unique", () => {
    const ids = recordsData.map((record) => record.id);

    expect(new Set(ids).size).toBe(ids.length);
  });

  it("serves the validated records through the catalog service", () => {
    expect(getCatalogRecords()).toEqual(recordsData);
  });

  it("resolves the full detail metadata of an individual record", () => {
    const record = getCatalogRecordById(217);

    expect(record?.code).toBe("DVD_0114");
    expect(record?.title).toBe("Retratos de familia");
    expect(record?.creator).toBe(
      "Dir. Alexandra Cardona Restrepo. Prod. Mónica Cardona",
    );
    expect(record?.format).toBe("DVD");
    expect(record?.duration).toBe("91 min");
    expect(record?.topics).toEqual(["Documental"]);
  });

  it("includes inventory fields such as Serie/Subserie and displayed formats", () => {
    const record = getCatalogRecords().find((item) => item.code === "UM_0001");

    expect(record?.serieSubserie).toBe("TG_0001");
    expect(record?.format).toBe("3/4");
    expect(record?.conservationStatus).toBe("Bueno");
    expect(record?.sourceSupport).toBe("Magnético");
  });

  it("searches and combines filters with the migrated dataset", () => {
    expect(filterCatalogRecords("Trasluz", emptyFilters)[0]?.code).toBe(
      "UMS_0007",
    );
    expect(
      filterCatalogRecords("luz", {
        ...emptyFilters,
        support: "U-Matic",
        type: "Audiovisual",
        period: "1990",
      })[0]?.code,
    ).toBe("UMS_0007");
  });
});

describe("catalog validation", () => {
  it("reports a malformed dataset that is not an array", () => {
    const result = validateCatalogRecords({});

    expect(result.records).toHaveLength(0);
    expect(result.issues).toHaveLength(1);
  });

  it("omits records with missing required fields", () => {
    const result = validateCatalogRecords([
      { ...recordsData[0], title: undefined },
    ]);

    expect(result.records).toHaveLength(0);
    expect(result.issues[0]).toContain("title");
  });

  it("omits records with invalid field types", () => {
    const result = validateCatalogRecords([
      { ...recordsData[0], year: "1990", topics: "memoria" },
    ]);

    expect(result.records).toHaveLength(0);
    expect(result.issues[0]).toContain("year");
    expect(result.issues[0]).toContain("topics");
  });

  it("omits records with duplicate identifiers", () => {
    const result = validateCatalogRecords([recordsData[0], recordsData[0]]);

    expect(result.records).toHaveLength(1);
    expect(result.issues[0]).toContain("duplicado");
  });

  it("accepts records without the optional color field", () => {
    const recordWithoutColor: Partial<(typeof recordsData)[number]> = {
      ...recordsData[1],
    };
    delete recordWithoutColor.color;

    expect(getCatalogRecordErrors(recordWithoutColor)).toHaveLength(0);
  });
});
