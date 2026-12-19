import { memo } from "react";
import type { CatalogRecord } from "../../types/catalog";
import TrabajoGradoBadge from "../../shared/ui/TrabajoGradoBadge";
import { getRecordImage } from "./recordImage";

type RecordCardProps = {
  record: CatalogRecord;
  onOpen: (id: number) => void;
};

const RecordCard = memo(({ record, onOpen }: RecordCardProps) => {
  const open = () => onOpen(record.id);
  const image = getRecordImage(record);

  return (
    <article
      className="item-card card card-interactive"
      tabIndex={0}
      role="button"
      aria-label={`Ver ficha de ${record.title}`}
      onClick={open}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      }}
    >
      <div className="item-visual">
        <img
          className="item-visual-image"
          src={image.src}
          alt={`Imagen de referencia: ${image.label}`}
        />
        <span className="tag">{record.code}</span>
        <TrabajoGradoBadge serieSubserie={record.serieSubserie} />
      </div>
      <div className="item-info">
        <div className="meta">
          {record.type} / {record.support}
        </div>
        <h3>{record.title}</h3>
        <p>
          {record.creator} · {record.year}
        </p>
        <div className="bottom">
          <span>{record.duration}</span>
          <span>VER FICHA ↗</span>
        </div>
      </div>
    </article>
  );
});

export default RecordCard;
