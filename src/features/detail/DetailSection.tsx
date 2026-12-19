import PageSection from "../../shared/ui/PageSection";
import DataTable from "../../shared/ui/DataTable";
import type { DataRow } from "../../shared/ui/DataTable";
import TrabajoGradoBadge from "../../shared/ui/TrabajoGradoBadge";
import { getRecordImage } from "../catalog/recordImage";
import type { CatalogRecord } from "../../types/catalog";

type DetailSectionProps = {
  active: boolean;
  record: CatalogRecord;
  onBack: () => void;
};

const present = (value?: string | number): string => {
  const text =
    value === undefined || value === null ? "" : String(value).trim();
  return text || "—";
};

const presentList = (values?: string[]): string =>
  values?.filter(Boolean).join(", ") || "—";

const presentGroup = (values?: Record<string, string>): string =>
  Object.values(values ?? {})
    .filter(Boolean)
    .join(" / ") || "—";

const DetailSection = ({ active, record, onBack }: DetailSectionProps) => {
  const image = getRecordImage(record);
  const rows: DataRow[] = [
    { label: "Código", value: present(record.code) },
    { label: "Serie/Subserie", value: present(record.serieSubserie) },
    { label: "Autor / realizador", value: present(record.creator) },
    { label: "Tipo de documento", value: present(record.type) },
    { label: "Año", value: present(record.year) },
    { label: "Soporte", value: present(record.support) },
    { label: "Soporte registrado", value: present(record.sourceSupport) },
    { label: "Formato", value: present(record.format) },
    { label: "Duración", value: present(record.duration) },
    { label: "Idioma", value: present(record.language) },
    { label: "Alcance y contenido", value: present(record.scope) },
    { label: "Cantidad de archivos", value: present(record.fileQuantity) },
    { label: "Derechos humanos", value: present(record.humanRights) },
    { label: "Fecha inicial", value: present(record.startDate) },
    { label: "Fecha final", value: present(record.endDate) },
    {
      label: "Unidad de conservación",
      value: presentGroup(record.conservationUnit),
    },
    {
      label: "Estado de conservación",
      value: present(record.conservationStatus),
    },
    {
      label: "Mecanismo de deterioro",
      value: present(record.deteriorationMechanism),
    },
    {
      label: "Observaciones de conservación",
      value: present(record.conservationObservations),
    },
    { label: "Calidad de sonido", value: present(record.soundQuality) },
    { label: "Velocidad", value: present(record.speed) },
    { label: "Calidad de imagen", value: present(record.imageQuality) },
    {
      label: "Observaciones técnicas",
      value: present(record.technicalObservations),
    },
    { label: "Tamaño / dimensión", value: present(record.dimensions) },
    { label: "Notas", value: present(record.notes) },
    { label: "Responsable", value: present(record.responsible) },
    { label: "Fecha de descripción", value: present(record.descriptionDate) },
    { label: "Ubicación", value: presentGroup(record.location) },
  ];

  if (record.durationRaw && record.durationRaw !== record.duration) {
    rows.push({
      label: "Duración registrada",
      value: present(record.durationRaw),
    });
  }

  const descriptors = presentList([
    ...(record.toponyms ?? []),
    ...(record.thematicDescriptors ?? []),
    ...(record.chronologicalDescriptors ?? []),
  ]);
  if (descriptors !== "—") {
    rows.push({ label: "Descriptores", value: descriptors });
  }

  const links = Array.from(
    new Set([
      ...(record.links ?? []),
      ...(record.virtualLink ? [record.virtualLink] : []),
    ]),
  );
  if (links.length > 0) {
    rows.push({
      label: "Enlace virtual",
      value: (
        <>
          {links.map((link) => (
            <a key={link} href={link} target="_blank" rel="noreferrer">
              {link}
            </a>
          ))}
        </>
      ),
    });
  }

  Object.entries(record.extraFields ?? {}).forEach(([label, value]) => {
    if (value) {
      rows.push({ label, value });
    }
  });

  return (
    <PageSection id="detail" active={active}>
      <div className="detail">
        <button className="back" onClick={onBack}>
          ← Volver al catálogo
        </button>
        <div className="detail-layout">
          <div className="detail-art">
            <img
              className="detail-art-image"
              src={image.src}
              alt={`Imagen de referencia: ${image.label}`}
            />
            <div className="code">LPAT / {record.code}</div>
            <div className="vertical">FONDO AUDIOVISUAL · UNAL</div>
          </div>
          <div className="detail-copy">
            <div className="kicker">
              {record.type.toUpperCase()} / {record.support.toUpperCase()}
              <TrabajoGradoBadge serieSubserie={record.serieSubserie} />
            </div>
            <h1>{record.title}</h1>
            <p className="lead">{record.description}</p>
            <div className="detail-tags">
              {record.topics.map((topic) => (
                <span key={topic} className="pill">
                  {topic}
                </span>
              ))}
            </div>
            <DataTable rows={rows} />
            <div className="notice">
              Esta ficha presenta información descriptiva de consulta pública.
              La disponibilidad de los materiales y las condiciones de acceso
              deben confirmarse con el Laboratorio.
            </div>
          </div>
        </div>
      </div>
    </PageSection>
  );
};

export default DetailSection;
