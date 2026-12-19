export type CatalogFilterOption = {
  value: string;
  label: string;
};

export const supportOptions: string[] = [
  "Filmico",
  "U-Matic",
  "DVD",
  "DVCAM",
  "VHS",
  "miniDV",
  "Beta",
  "Digital",
];

export const documentTypeOptions: string[] = [
  "Audiovisual",
  "Escrito",
  "Memorias",
  "Ensayo",
  "Documento",
];

export const genreOptions: CatalogFilterOption[] = [
  { value: "Ficción", label: "Ficción" },
  { value: "Documental", label: "Documental" },
  { value: "Serie web", label: "Serie web" },
  { value: "Experimental", label: "Experimental" },
  { value: "Otro", label: "Otro" },
];

export const periodOptions: CatalogFilterOption[] = [
  { value: "1980", label: "1980–1989" },
  { value: "1990", label: "1990–1999" },
  { value: "2000", label: "2000–2009" },
  { value: "2010", label: "2010–2019" },
  { value: "2020", label: "2020–presente" },
];
