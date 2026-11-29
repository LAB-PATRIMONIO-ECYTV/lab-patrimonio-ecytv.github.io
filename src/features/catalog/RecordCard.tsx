import { memo } from "react";
import type { CatalogRecord } from "../../types/catalog";
import TrabajoGradoBadge from "../../shared/ui/TrabajoGradoBadge";
import { visualClasses } from "./catalogOptions";

type RecordCardProps = {
  record: CatalogRecord;
  index: number;
  onOpen: (id: number) => void;
};

const RecordCard = memo(({ record, index, onOpen }: RecordCardProps) => {
  const open = () => onOpen(record.id);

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
      <div
        className={`item-visual ${visualClasses[index % visualClasses.length]}`}
      >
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
