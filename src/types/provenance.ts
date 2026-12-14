export interface Provenance {
  demo: boolean;
  verified: boolean;
  source: string;
  verificationStatus: "demo" | "unverified" | "pending" | "verified";
}
export const DEMO_PROVENANCE: Provenance = {
  demo: true,
  verified: false,
  source: "Contenu fictif du prototype Teranga",
  verificationStatus: "demo",
};
export interface FutureNotification {
  talentId: number;
  kind: "video" | "performance" | "profile" | "competition";
  occurredAt: string;
  source: string;
}
