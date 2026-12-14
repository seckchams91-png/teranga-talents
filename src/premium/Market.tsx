import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "./ui";

const CONTACT_EMAIL = "compte@ttalent.pro";

export function Partners() {
  const [done, setDone] = useState(false);
  // Pas de stockage côté site : la demande part par la messagerie du
  // partenaire, adressée à l'équipe Teranga Talents.
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const v = (k: string) => String(d.get(k) || "").trim();
    const body = [
      `Structure : ${v("name")}`,
      `Activité : ${v("activity")}`,
      `Ville : ${v("city")}`,
      `Contact : ${v("email")}`,
      "",
      v("offer"),
    ].join("\n");
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      `Devenir partenaire – ${v("name")}`,
    )}&body=${encodeURIComponent(body)}`;
    setDone(true);
  };
  return (
    <div className="premium inner-page partner-page">
      <div className="container partner-layout">
        <div>
          <p className="eyebrow">Rejoins le collectif</p>
          <h1>
            TON EXPERTISE.
            <br />
            <em>LEUR PROGRESSION.</em>
          </h1>
          <p>
            Boutiques, équipementiers, coachs, prestataires et lieux sportifs :
            Teranga Sport Market prépare votre espace.
          </p>
          <div className="partner-benefits">
            {[
              "Présente ton activité et ta ville.",
              "Référence tes équipements ou services.",
              "Entre en relation avec les sportifs.",
            ].map((t) => (
              <p key={t}>
                <Icon name="check" />
                {t}
              </p>
            ))}
          </div>
        </div>
        <div className="partner-form">
          {done ? (
            <div role="status">
              <Icon name="check" size={40} />
              <h2>Votre messagerie s’est ouverte.</h2>
              <p>
                Envoyez l’e-mail préparé : l’équipe Teranga Talents vous
                répondra. Rien ne s’est ouvert ? Écrivez-nous directement à{" "}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
              </p>
              <Link to="/" className="btn btn-dark">
                Retour à l’accueil <Icon />
              </Link>
            </div>
          ) : (
            <form onSubmit={submit}>
              <h2>Présente ton activité.</h2>
              <label>
                Nom de la structure
                <input
                  required
                  name="name"
                  maxLength={120}
                  placeholder="Boutique, studio, activité…"
                />
              </label>
              <label>
                Type d’activité
                <select required name="activity" defaultValue="">
                  <option value="" disabled>
                    Choisir une activité
                  </option>
                  <option>Boutique / équipementier</option>
                  <option>Coach / préparateur physique</option>
                  <option>Santé / récupération</option>
                  <option>Photo / vidéo sportive</option>
                  <option>Salle / terrain</option>
                  <option>Camp / formation</option>
                  <option>Autre partenaire</option>
                </select>
              </label>
              <label>
                Ville
                <input required name="city" placeholder="Dakar, Thiès, Saint-Louis…" />
              </label>
              <label>
                Contact professionnel
                <input required name="email" type="email" placeholder="votre@email.sn" />
              </label>
              <label>
                Ton offre
                <textarea
                  required
                  name="offer"
                  rows={3}
                  maxLength={1500}
                  placeholder="Ce que tu proposes aux sportifs…"
                />
              </label>
              <button className="btn btn-green" type="submit">
                Envoyer ma demande <Icon size={18} />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
