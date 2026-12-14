import { useEffect, useRef, useState } from "react";

import { Link, useSearchParams } from "react-router-dom";

import { SPORTS } from "./data";
import { useAllTalents } from "./useTalents";

import { EmptyState, Icon, TalentCard } from "./ui";

import { useSaved } from "../context/SavedContext";

import { useCommunity } from "../context/CommunityContext";

export const normalizeSearch = (value: string) =>
  value

    .normalize("NFD")

    .replace(/[\u0300-\u036f]/g, "")

    .toLowerCase();

export function TalentSearch() {
  const [params, setParams] = useSearchParams();

  const searchRef = useRef<HTMLInputElement>(null);

  const { compare, toggleCompare } = useCommunity();

  const [expanded, setExpanded] = useState(false);

  const { savedTalentIds } = useSaved();

  const { talents } = useAllTalents();

  const sport = params.get("sport") || "";

  const discipline = SPORTS.find((s) => s.name === sport);

  const query = params.get("q") || "";

  const filters = [
    "sport",

    "country",

    "region",

    "city",

    "age",
    "ageMin",
    "ageMax",

    "sex",

    "specialty",

    "club",

    "academy",

    "level",

    "verified",

    "video",

    "height",

    "saved",
  ];

  const activeCount = filters.filter((f) => params.has(f)).length;

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);

    value ? next.set(key, value) : next.delete(key);

    if (key === "sport") {
      next.delete("specialty");

      next.delete("height");
    }

    setParams(next, {
      replace: true,
    });
  };

  useEffect(() => {
    if (params.get("focus") === "search") searchRef.current?.focus();
  }, [params]);

  const result = talents.filter((t) => {
    if (
      query &&
      !normalizeSearch(
        `${t.name} ${t.city} ${t.sport} ${t.specialty} ${t.club}`,
      ).includes(normalizeSearch(query))
    )
      return false;

    if (sport && t.sport !== sport) return false;

    if (params.get("country") && t.country !== params.get("country"))
      return false;

    if (params.get("region") && t.region !== params.get("region")) return false;

    if (params.get("city") && t.city !== params.get("city")) return false;

    if (params.get("sex") && t.sex !== params.get("sex")) return false;

    if (params.get("specialty") && t.specialty !== params.get("specialty"))
      return false;

    if (params.get("club") && t.club !== params.get("club")) return false;

    if (
      params.get("academy") &&
      (!normalizeSearch(t.club).includes("academie") ||
        t.club !== params.get("academy"))
    )
      return false;

    if (params.get("level") && t.level !== params.get("level")) return false;

    if (params.get("verified") && !t.verified) return false;

    if (params.get("video") && !t.video) return false;

    if (params.get("saved") && !savedTalentIds.includes(t.id)) return false;

    if (
      params.get("height") &&
      (!t.height || t.height < Number(params.get("height")))
    )
      return false;

    if (params.get("ageMin") && t.age < Number(params.get("ageMin")))
      return false;

    if (params.get("ageMax") && t.age > Number(params.get("ageMax")))
      return false;

    const age = params.get("age");

    if (age === "u18" && t.age >= 18) return false;

    if (age === "18-23" && (t.age < 18 || t.age > 23)) return false;

    if (age === "24+" && t.age < 24) return false;

    return true;
  }).sort((a, b) =>
    params.get("sort") === "age"
      ? a.age - b.age
      : params.get("sort") === "name"
        ? a.name.localeCompare(b.name, "fr")
        : 0,
  );

  const select = (
    key: string,

    label: string,

    values:
      | string[]
      | {
          value: string;

          label: string;
        }[],
  ) => (
    <label className="filter-field">
      {label}

      <select
        aria-label={label}
        value={params.get(key) || ""}
        onChange={(e) => update(key, e.target.value)}
      >
        <option value="">Tous</option>

        {values.map((v) =>
          typeof v === "string" ? (
            <option key={v}>{v}</option>
          ) : (
            <option key={v.value} value={v.value}>
              {v.label}
            </option>
          ),
        )}
      </select>
    </label>
  );

  return (
    <div className="premium inner-page">
      <div className="page-banner">
        <div className="container">
          <p className="eyebrow">Scouting · Tous les sports</p>

          <h1>
            LE PROCHAIN TALENT.
            <br />
            <em>À PORTÉE DE REGARD.</em>
          </h1>

          <p>
            Un sport, un parcours, une ambition. Trouve les profils qui te
            parlent.
          </p>
        </div>
      </div>

      <div className="container search-content">

        <div className="search-bar">
          <Icon name="search" />

          <input
            ref={searchRef}
            aria-label="Rechercher un talent"
            placeholder="Nom, ville, club, discipline…"
            value={query}
            onChange={(e) => update("q", e.target.value)}
          />

          <button
            className="btn btn-dark filter-toggle"
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
            aria-controls="advanced-filters"
          >
            <Icon name="filter" size={18} />
            Filtres {activeCount > 0 && `(${activeCount})`}
          </button>
        </div>

        <div className="primary-filters">
          {select(
            "sport",

            "Discipline",

            SPORTS.map((s) => s.name),
          )}

          {select("region", "Région", [
            "Dakar",

            "Thiès",

            "Saint-Louis",

            "Ziguinchor",

            "Kaolack",

            "Diourbel",

            "Fatick",

            "Kaffrine",

            "Kédougou",

            "Kolda",

            "Louga",

            "Matam",

            "Sédhiou",

            "Tambacounda",
          ])}

          {select("age", "Âge", [
            {
              value: "u18",

              label: "Moins de 18 ans",
            },

            {
              value: "18-23",

              label: "18–23 ans",
            },

            {
              value: "24+",

              label: "24 ans et plus",
            },
          ])}

          {select(
            "specialty",

            discipline?.category || "Poste / spécialité",

            discipline?.options.length
              ? [
                  ...new Set([
                    ...discipline.options,

                    ...talents.filter((t) => t.sport === sport).map(
                      (t) => t.specialty,
                    ),
                  ]),
                ]
              : [
                  ...new Set(
                    talents.filter((t) => !sport || t.sport === sport).map(
                      (t) => t.specialty,
                    ),
                  ),
                ],
          )}
        </div>

        {expanded && (
          <div className="advanced-filters" id="advanced-filters">
            {[
              ["ageMin", "Âge minimum"],
              ["ageMax", "Âge maximum"],
            ].map(([key, label]) => (
              <label className="filter-field" key={key}>
                {label}
                <input
                  type="number"
                  min="5"
                  max="100"
                  aria-label={label}
                  value={params.get(key) || ""}
                  onChange={(e) => update(key, e.target.value)}
                />
              </label>
            ))}

            {select("country", "Pays", [
              "Sénégal",

              "Mali",

              "Guinée",

              "Côte d’Ivoire",
            ])}

            {select("city", "Ville", [
              ...new Set(talents.map((t) => t.city)),
            ])}

            {select("sex", "Sexe", ["Femme", "Homme"])}

            {select("level", "Niveau", [
              ...new Set(talents.map((t) => t.level)),
            ])}

            {select("club", "Club / structure", [
              ...new Set(talents.map((t) => t.club)),
            ])}

            {select("academy", "Académie", [
              ...new Set(
                talents.filter((t) =>
                  normalizeSearch(t.club).includes("academie"),
                ).map((t) => t.club),
              ),
            ])}

            {sport === "Basketball" &&
              select("height", "Taille minimum", [
                {
                  value: "180",

                  label: "180 cm",
                },

                {
                  value: "190",

                  label: "190 cm",
                },

                {
                  value: "200",

                  label: "200 cm",
                },
              ])}

            <div className="filter-checks">
              {[
                ["verified", "Identité vérifiée"],

                ["video", "Avec une vidéo"],

                ["saved", "Mes talents enregistrés"],
              ].map(([key, label]) => (
                <label key={key}>
                  <input
                    type="checkbox"
                    checked={params.has(key)}
                    onChange={(e) =>
                      update(key, e.target.checked ? "true" : "")
                    }
                  />

                  {label}
                </label>
              ))}
            </div>
          </div>
        )}

        <div className="results-toolbar">
          <p aria-live="polite">
            <strong>{result.length}</strong>{" "}
            {result.length > 1 ? "talents à découvrir" : "talent à découvrir"}
            {sport && ` · ${sport}`}
          </p>

          <div>
            {activeCount > 0 && (
              <button className="reset-link" onClick={() => setParams({})}>
                Tout réinitialiser
              </button>
            )}

            <select
              aria-label="Trier les talents"
              value={params.get("sort") || ""}
              onChange={(e) => update("sort", e.target.value)}
            >
              <option value="">Sélection éditoriale</option>

              <option value="age">Âge croissant</option>

              <option value="name">Nom A–Z</option>
            </select>
          </div>
        </div>

        <div className="compare-toolbar">
          <span aria-live="polite">
            {compare.length}/4 profils sélectionnés
          </span>
          <Link className="btn btn-dark" to="/comparer">
            Comparer les profils
          </Link>
        </div>

        {result.length ? (
          <div className="talent-grid">
            {result.map((t) => (
              <div key={t.id}>
                <label className="compare-check">
                  <input
                    type="checkbox"
                    checked={compare.includes(t.id)}
                    disabled={compare.length >= 4 && !compare.includes(t.id)}
                    onChange={() => toggleCompare(t.id)}
                  />
                  Comparer {t.name}
                </label>
                <TalentCard talent={t} />
              </div>
            ))}
          </div>
        ) : (
          <EmptyState onReset={() => setParams({})} />
        )}
      </div>
    </div>
  );
}
