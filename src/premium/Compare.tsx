import { Link } from "react-router-dom";
import { useCommunity } from "../context/CommunityContext";
import { Photo } from "./ui";
import { useAllTalents } from "./useTalents";
export function Compare() {
  const { compare, toggleCompare, clearCompare } = useCommunity();
  const talents = useAllTalents().talents.filter((t) =>
    compare.includes(t.id),
  );
  return (
    <div className="premium inner-page container v21-page">
      <p className="eyebrow">Scouting · 2 à 4 profils</p>
      <h1>COMPARER LES PROFILS</h1>
      <Link className="btn btn-outline" to="/talents">
        Choisir des talents
      </Link>
      {talents.length < 2 && (
        <p role="status">
          Sélectionnez au moins deux talents pour comparer leurs parcours.
        </p>
      )}
      {!!talents.length && (
        <>
          <button className="btn btn-outline" onClick={clearCompare}>
            Vider la sélection
          </button>
          <div className="comparison-grid">
            {talents.map((t) => (
              <article className="v21-card" key={t.id}>
                <Photo talent={t} />
                <h2>{t.name}</h2>
                <p>
                  {t.age} ans · {t.city}, {t.country}
                </p>
                <dl>
                  {[
                    ["Sport", t.sport],
                    ["Spécialité", t.specialty],
                    ["Niveau", t.level],
                    ["Taille", t.height ? `${t.height} cm` : "Non renseignée"],
                    ["Poids", t.weight ? `${t.weight} kg` : "Non renseigné"],
                    ["Club", t.club],
                    [
                      "Vérification",
                      t.verified ? "Vérifiée" : "Non vérifié",
                    ],
                    ["Vidéo", t.video ? "Lien disponible" : "Aucune vidéo"],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                  {t.stats.map((s) => (
                    <div key={s.label}>
                      <dt>{s.label}</dt>
                      <dd>{s.value}</dd>
                    </div>
                  ))}
                </dl>
                <Link className="btn btn-dark" to={`/talents/${t.slug}`}>
                  Voir le profil
                </Link>
                <button
                  className="btn btn-outline"
                  onClick={() => toggleCompare(t.id)}
                >
                  Retirer {t.name}
                </button>
              </article>
            ))}
          </div>
          <p>
            Les statistiques de disciplines différentes ne sont pas directement
            comparables.
          </p>
        </>
      )}
    </div>
  );
}
