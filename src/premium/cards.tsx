import { Link } from "react-router-dom";
import { Opportunity } from "../types/opportunity";
import { Icon } from "./ui";
import { useSaved } from "../context/SavedContext";
export function OpportunityCard({
  opportunity: o,
}: {
  opportunity: Opportunity;
}) {
  const { isOpportunitySaved, toggleSaveOpportunity } = useSaved();
  const saved = isOpportunitySaved(o.id);
  return (
    <article className={`opportunity-card opportunity-${o.type.toLowerCase()}`}>
      <div className="opportunity-top">
        <span className="opportunity-type">{o.type}</span>
        <button
          aria-label={`${saved ? "Retirer" : "Enregistrer"} l’opportunité ${o.titre}`}
          aria-pressed={saved}
          onClick={() => toggleSaveOpportunity(o.id)}
          className={`save-button ${saved ? "saved" : ""}`}
        >
          <Icon name="heart" size={18} />
        </button>
      </div>
      <p className="opportunity-org">{o.structure}</p>
      <h3>{o.titre}</h3>
      <div className="opportunity-info">
        <span>
          <Icon name="run" size={15} />
          {o.sport}
        </span>
        <span>
          <Icon name="pin" size={15} />
          {o.ville}
        </span>
        <span>
          <Icon name="user" size={15} />
          {o.age}
        </span>
      </div>
      <div className="opportunity-deadline">
        <span>
          {o.statut === "Terminée" ? "Terminée" : "Candidature avant le"}
        </span>
        <b>{o.dateLimite || o.date}</b>
      </div>
      <Link
        className="card-link"
        to={`/opportunites/${o.slug || `${o.id}-offre`}`}
      >
        Voir l’opportunité <Icon size={18} />
      </Link>
      {o.demo && <small className="card-demo">Offre de démonstration</small>}
    </article>
  );
}
