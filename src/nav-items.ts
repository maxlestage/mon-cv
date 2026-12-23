import { uiStrings } from "./cv-data";
import type { NavItem } from "./components/Nav";

/** Les sections du CV, dans l'ordre de la page (menu et pied de page). */
export const NAV_ITEMS: NavItem[] = [
  { id: "about", label: uiStrings.brief },
  { id: "experience", label: uiStrings.sections.experience },
  { id: "formation", label: uiStrings.sections.education },
  { id: "competences", label: uiStrings.sections.skills },
  { id: "atouts", label: uiStrings.sections.strengths },
  { id: "autres", label: uiStrings.sections.otherExperience },
  { id: "contact", label: uiStrings.contact },
];
