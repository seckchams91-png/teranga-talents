import { Traffic } from "./premium/Traffic";
import { recordVisit } from "./services/trafficService";
import { Suspense, useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { Navigation, Footer, MobileTabBar } from "./premium/Navigation";
import { Home } from "./premium/Home";
import { TalentSearch } from "./premium/Search";
import { Passport } from "./premium/Passport";
import { Opportunities, OpportunityDetail } from "./premium/Opportunities";
import { Partners } from "./premium/Market";
import { Information, NotFound } from "./premium/Other";
import { SportNews } from "./premium/News";
import {
  Events,
  Marketplace,
  VideosPage,
  Shops,
  StructureProfile,
  Structures,
} from "./premium/Live";
import { Account, AccountForm } from "./premium/Account";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";
import { RoleProtectedRoute } from "./components/auth/RoleProtectedRoute";
import "./premium/premium.css";
import { Compare } from "./premium/Compare";
import { PhotoModeration, ReportModeration, StructureModeration, VideoModeration } from "./premium/Admin";
import { StructureSpace } from "./premium/StructureSpace";
import { Messages } from "./premium/Messages";

function PageState() {
  const { pathname, hash } = useLocation();
  useEffect(() => { void recordVisit(pathname); }, [pathname]);
  useEffect(() => {
    // Lien vers une section (ex. /#videos) : on y descend ; sinon haut de page.
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant", block: "start" });
    else window.scrollTo({ top: 0, behavior: "instant" });
    const title =
      pathname === "/"
        ? "Le talent mérite d’être vu"
        : pathname.startsWith("/talents/")
          ? "Passeport sportif"
          : pathname === "/talents"
            ? "Explorer les talents"
            : pathname.startsWith("/opportunites")
              ? "Des opportunités concrètes"
              : pathname.startsWith("/marketplace")
                ? "Teranga Sport Market"
                : pathname === "/inscription"
                  ? "Créer mon profil"
                  : pathname === "/connexion"
                    ? "Connexion"
                    : pathname === "/structures"
                      ? "Clubs & Académies"
                      : "Le collectif sportif";
    const dedicatedTitle =
      pathname === "/messages"
        ? "Mes messages"
        : pathname === "/videos"
        ? "Vidéos"
        : pathname === "/actualites"
        ? "Actualité sport"
        : pathname === "/evenements"
          ? "Agenda sportif"
          : pathname === "/comparer"
            ? "Comparer les profils"
            : pathname.startsWith("/boutique")
              ? "Boutiques & professionnels"
              : title;
    document.title = `${dedicatedTitle} — TERANGA TALENTS`;
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const { pathname } = useLocation();
  return (
    <>
      <PageState />
      <div className={pathname === "/" ? "home-live-navigation" : ""}>
        <Navigation />
      </div>
      <main id="main-content" tabIndex={-1}>
        <Suspense
          fallback={
            <div
              className="premium container"
              style={{ padding: "80px 0" }}
              role="status"
            >
              Chargement de ton espace…
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/comparer" element={<Compare />} />
            <Route path="/boutiques" element={<Shops />} />
            <Route path="/boutique/:slug" element={<Shops />} />
            <Route path="/evenements" element={<Events />} />
            <Route path="/talents" element={<TalentSearch />} />
            <Route path="/talents/:slug" element={<Passport />} />
            <Route path="/talent/:slug" element={<Passport />} />
            <Route path="/opportunites" element={<Opportunities />} />
            <Route path="/opportunites/:slug" element={<OpportunityDetail />} />
            <Route path="/structures" element={<Structures />} />
            <Route path="/structure/:slug" element={<StructureProfile />} />
            <Route path="/actualites" element={<SportNews />} />
            <Route path="/ecosysteme" element={<Navigate to="/actualites" replace />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/marketplace/:id" element={<Marketplace />} />
            <Route path="/partenaires" element={<Partners />} />
            <Route path="/confiance" element={<Information />} />
            <Route path="/confidentialite" element={<Information />} />
            <Route path="/connexion" element={<AccountForm />} />
            <Route path="/inscription" element={<AccountForm registerMode />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Account />
                </ProtectedRoute>
              }
            />
            <Route
              path="/messages"
              element={
                <ProtectedRoute>
                  <Messages />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/structure"
              element={
                <RoleProtectedRoute allowedRoles={["organization"]}>
                  <StructureSpace />
                </RoleProtectedRoute>
              }
            />
            <Route path="/admin/statistiques" element={<ProtectedRoute><Traffic /></ProtectedRoute>} />
            <Route
              path="/admin/moderation"
              element={
                <ProtectedRoute>
                  <VideoModeration />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/photos"
              element={
                <ProtectedRoute>
                  <PhotoModeration />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/signalements"
              element={
                <ProtectedRoute>
                  <ReportModeration />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/structures"
              element={
                <ProtectedRoute>
                  <StructureModeration />
                </ProtectedRoute>
              }
            />
            {/* Ancienne page Fil : les vidéos sont désormais sur l’accueil. */}
            <Route path="/feed" element={<Navigate to="/videos" replace />} />
            <Route path="/videos" element={<VideosPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <MobileTabBar />
    </>
  );
}
