export const isTrabajoGrado = (serieSubserie?: string): boolean =>
  serieSubserie?.trim().toUpperCase().startsWith("TG_") === true;
