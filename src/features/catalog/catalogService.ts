import recordsData from "./data/records.json";
import { validateCatalogRecords } from "./catalogValidation";
import type { CatalogFilters, CatalogRecord } from "../../types/catalog";
import { isTrabajoGrado } from "../../shared/utils/trabajoGrado";

export type CatalogDataSource = {
  getAll: () => CatalogRecord[];
  getById: (id: number | null) => CatalogRecord | undefined;
};

const { records, issues } = validateCatalogRecords(recordsData);

if (issues.length > 0) {
  console.warn(
    `[catálogo] Se omitieron registros inválidos del dataset: ${issues.join(" ")}`,
  );
}

const localCatalogDataSource: CatalogDataSource = {
  getAll: () => records,
  getById: (id) =>
    id === null ? undefined : records.find((record) => record.id === id),
};

export const getCatalogRecords = (): CatalogRecord[] =>
  localCatalogDataSource.getAll();

export const getCatalogRecordById = (
  id: number | null,
): CatalogRecord | undefined => localCatalogDataSource.getById(id);

const genrePatterns: ReadonlyArray<{ value: string; pattern: RegExp }> = [
  { value: "Ficción", pattern: /ficcion/ },
  { value: "Documental", pattern: /documental/ },
  { value: "Serie web", pattern: /serie ?web/ },
  { value: "Experimental", pattern: /experimental/ },
];

const normalizeText = (value: string): string =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

export const getRecordGenres = (record: CatalogRecord): string[] => {
  const text = normalizeText(
    [
      ...(record.topics ?? []),
      record.scope ?? "",
      record.description ?? "",
    ].join(" "),
  );
  const matches = genrePatterns
    .filter(({ pattern }) => pattern.test(text))
    .map(({ value }) => value);
  return matches.length > 0 ? matches : ["Otro"];
};

export const filterCatalogRecords = (
  query: string,
  filters: CatalogFilters,
): CatalogRecord[] => {
  const normalizedQuery = query.trim().toLowerCase();

  return localCatalogDataSource.getAll().filter(
    (record) =>
      (!filters.support || record.support === filters.support) &&
      (!filters.type || record.type === filters.type) &&
      (!filters.genre || getRecordGenres(record).includes(filters.genre)) &&
      (!filters.period || record.period === filters.period) &&
      (!filters.trabajosGrado || isTrabajoGrado(record.serieSubserie)) &&
      (!normalizedQuery ||
        [
          record.title,
          record.creator,
          record.code,
          record.type,
          record.support,
          record.serieSubserie,
          record.scope,
          record.language,
          record.humanRights,
          record.conservationStatus,
          record.sourceSupport,
          record.responsible,
          record.notes,
          record.virtualLink,
          ...record.topics,
          ...(record.toponyms ?? []),
          ...(record.thematicDescriptors ?? []),
          ...(record.chronologicalDescriptors ?? []),
          ...(record.links ?? []),
        ]
          .filter((value): value is string => Boolean(value))
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery)),
  );
};
