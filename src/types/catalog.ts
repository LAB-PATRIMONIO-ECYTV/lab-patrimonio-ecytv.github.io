export type CatalogInventoryUnit = {
  box: string;
  folder: string;
  envelope: string;
  negativeSleeve: string;
  can: string;
  other: string;
};

export type CatalogLocation = {
  deposit: string;
  module: string;
  side: string;
  shelf: string;
  shelfLevel: string;
};

export type CatalogRecordSource = {
  inventorySheet: string;
  entitySender?: string;
  entityProducer?: string;
  administrativeUnit?: string;
  producingOffice?: string;
};

export type CatalogRecord = {
  id: number;
  code: string;
  title: string;
  creator: string;
  type: string;
  support: string;
  year: number;
  period: string;
  duration: string;
  language: string;
  format: string;
  description: string;
  topics: string[];
  color?: string;
  orderNumber?: string;
  serieSubserie?: string;
  scope?: string;
  fileQuantity?: string;
  humanRights?: string;
  toponyms?: string[];
  thematicDescriptors?: string[];
  chronologicalDescriptors?: string[];
  startDate?: string;
  endDate?: string;
  durationRaw?: string;
  conservationUnit?: CatalogInventoryUnit;
  conservationStatus?: string;
  deteriorationMechanism?: string;
  conservationObservations?: string;
  sourceSupport?: string;
  soundQuality?: string;
  speed?: string;
  imageQuality?: string;
  technicalObservations?: string;
  dimensions?: string;
  notes?: string;
  responsible?: string;
  descriptionDate?: string;
  location?: CatalogLocation;
  virtualLink?: string;
  links?: string[];
  extraFields?: Record<string, string>;
  source?: CatalogRecordSource;
};

export type CatalogFilters = {
  support: string;
  /** Tipo de documento (campo `type` del inventario). */
  type: string;
  /** Temática/tipo de obra derivada de `topics`. */
  genre: string;
  period: string;
  trabajosGrado: boolean;
};
