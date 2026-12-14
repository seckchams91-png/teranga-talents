import { Link, useLocation } from "react-router-dom";
import { Icon } from "./ui";
export function Information() {
  const { pathname } = useLocation();
  const privacy = pathname === "/confidentialite";
  return (
    <div className="premium inner-page">
      <div className="container information-page">
        <p className="eyebrow">
          {privacy ? "Confidentialité" : "Confiance & protection"}
        </p>
        <h1>
          {privacy
            ? "TON PARCOURS. TES DONNÉES."
            : "LA CONFIANCE SE CONSTRUIT."}
        </h1>
        {privacy ? (
          <>
            <h2>Ce que nous enregistrons</h2>
            <p>
              Ton compte (nom, adresse e-mail ; le mot de passe est chiffré par
              le service d’authentification), ton profil sportif (discipline,
              poste, région, ville, taille, poids, présentation, photo), tes
              vidéos et tes candidatures. Pour une structure : sa fiche, ses
              offres et les candidatures reçues.
            </p>
            <h2>Ce qui est public, ce qui ne l’est pas</h2>
            <p>
              Ton passeport sportif est visible de tous : nom, âge, discipline,
              ville, photo, présentation et vidéos publiées. Ta
              date de naissance n’est jamais affichée (seul l’âge l’est), et
              ton adresse e-mail n’est jamais publiée. Une structure ne voit
              que les candidatures envoyées à ses propres offres.
            </p>
            <h2>Les mineurs</h2>
            <p>
              Les profils de mineurs ne comportent aucune coordonnée publique,
              leurs vidéos sont surveillées par l’équipe, et toute
              candidature ou rencontre se fait avec l’accord du représentant
              légal.
            </p>
            <h2>Où sont tes données</h2>
            <p>
              Elles sont hébergées chez OVHcloud, sur un serveur exploité par
              Teranga Talents, et ne sont ni vendues ni cédées. Les e-mails
              (confirmation d’inscription, notifications) partent de l’adresse{" "}
              compte@ttalent.pro.
            </p>
            <h2>Tes droits</h2>
            <p>
              Conformément à la loi sénégalaise n° 2008-12 sur la protection
              des données à caractère personnel, tu peux demander l’accès, la
              rectification ou la suppression de tes données en écrivant à{" "}
              <a href="mailto:compte@ttalent.pro">compte@ttalent.pro</a>. Tu
              peux modifier ton profil et supprimer tes vidéos à tout moment
              depuis ton espace.
            </p>
            <h2 id="suppression">Supprimer ton compte</h2>
            <p>
              Sur le site comme dans l’application : Mon profil → « Supprimer
              mon compte », puis confirme en tapant SUPPRIMER. Ton profil, tes
              vidéos, tes photos, tes messages et tes appareils enregistrés
              pour les notifications sont effacés immédiatement et
              définitivement. Tu n’arrives plus à te connecter ? Écris à{" "}
              <a href="mailto:compte@ttalent.pro">compte@ttalent.pro</a> depuis
              l’adresse de ton compte : la suppression est faite sous 30 jours.
            </p>
            <h2>Notifications</h2>
            <p>
              Si tu les autorises dans l’application, un identifiant de ton
              téléphone est enregistré pour te prévenir d’un nouveau message.
              Il est transmis uniquement à Google (Android) ou Apple (iPhone)
              pour l’envoi, et supprimé à la déconnexion ou à la
              désinstallation.
            </p>
            <h2>Mesure de fréquentation</h2>
            <p>Le site compte les visites et les pages vues par jour. Un identifiant aléatoire est conservé dans la session du navigateur et renouvelé chaque jour. Ce suivi n’enregistre ni votre nom, ni votre adresse e-mail, ni votre adresse IP ; il n’enregistre pas non plus les paramètres des liens ou les pages privées. Les statistiques sont réservées aux administrateurs et les enregistrements sont conservés 90 jours. Les réglages « Ne pas me suivre » et Global Privacy Control sont respectés.</p>
            <h2>Sur cet appareil</h2>
            <p>
              Tes favoris, les talents suivis et ta sélection de comparaison
              sont enregistrés uniquement dans ce navigateur.
            </p>
            <button
              className="btn btn-dark"
              onClick={() => {
                [
                  "teranga-demo-saved",
                  "teranga-followed-v21",
                  "teranga-compare-v21",
                  "teranga-feed-likes",
                  "teranga-feed-saved",
                  "teranga-feed-comments",
                ].forEach((key) => localStorage.removeItem(key));
                window.location.reload();
              }}
            >
              Effacer les favoris de cet appareil <Icon />
            </button>
          </>
        ) : (
          <>
            <h2>Des structures vérifiées</h2>
            <p>
              L’équipe Teranga Talents vérifie l’existence réelle des clubs et
              académies. Leurs offres affichent « Structure vérifiée » ; les
              autres portent la mention « Structure non vérifiée ». Une
              détection ou un essai ne doit jamais être payant : signale-nous
              toute demande d’argent à compte@ttalent.pro.
            </p>
            <h2>Des vidéos surveillées</h2>
            <p>
              Les vidéos sont publiées dès leur envoi, et l’équipe est prévenue
              de chaque nouvelle publication : toute vidéo inappropriée est
              retirée. Un signalement à compte@ttalent.pro est traité en priorité.
            </p>
            <h2>Les mineurs d’abord</h2>
            <p>
              Aucune coordonnée personnelle publique, date de naissance
              masquée, et l’accord du représentant légal pour toute
              candidature.
            </p>
            <h2>Pas de faux score</h2>
            <p>
              Aucun score automatique ni « note IA » n’est attribué aux
              talents. Un badge correspond à une vérification réelle et
              distincte.
            </p>
            <Link className="btn btn-green" to="/talents">
              Découvrir les talents <Icon />
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
export function NotFound() {
  return (
    <div className="premium inner-page container not-found">
      <p className="eyebrow">404 · Hors du terrain</p>
      <h1>CETTE PAGE N’EST PAS ENCORE ICI.</h1>
      <Link className="btn btn-green" to="/">
        Retour à l’accueil <Icon />
      </Link>
    </div>
  );
}
