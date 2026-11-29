import { isTrabajoGrado } from "../utils/trabajoGrado";

const LABEL = "Trabajo de grado";

type TrabajoGradoBadgeProps = {
  serieSubserie?: string;
  compact?: boolean;
};

const TrabajoGradoBadge = ({
  serieSubserie,
  compact = false,
}: TrabajoGradoBadgeProps) => {
  if (!isTrabajoGrado(serieSubserie)) {
    return null;
  }

  return (
    <span
      className={`tg-badge${compact ? " tg-badge--compact" : ""}`}
      title={LABEL}
      aria-label={LABEL}
    >
      {compact ? "TG" : LABEL}
    </span>
  );
};

export default TrabajoGradoBadge;
