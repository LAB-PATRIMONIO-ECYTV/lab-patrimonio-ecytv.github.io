import type { PageId } from "../../types/navigation";
import AboutSection from "../about/AboutSection";

type HomeSectionProps = {
  active: boolean;
  onNavigate: (id: PageId) => void;
};

const HomeSection = ({ active, onNavigate }: HomeSectionProps) => {
  return <AboutSection id="home" active={active} onNavigate={onNavigate} />;
};

export default HomeSection;
