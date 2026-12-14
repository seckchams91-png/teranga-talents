import React, { createContext, useContext, useEffect, useState } from "react";
import { ApplicationSubmission } from "../types/user";

interface SavedContextType {
  savedOpportunityIds: number[];
  savedTalentIds: number[];
  applications: ApplicationSubmission[];
  toggleSaveOpportunity: (id: number) => void;
  isOpportunitySaved: (id: number) => boolean;
  toggleSaveTalent: (id: number) => void;
  removeSavedTalent: (id: number) => void;
  isTalentSaved: (id: number) => boolean;
  submitApplication: (opportunityId: number, message?: string) => void;
  hasApplied: (opportunityId: number) => boolean;
}

const SavedContext = createContext<SavedContextType | undefined>(undefined);

function readDemoState(): {
  talents: number[];
  opportunities: number[];
  applications: ApplicationSubmission[];
} {
  try {
    const data = JSON.parse(localStorage.getItem("teranga-demo-saved") || "{}");
    const ids = (value: unknown) =>
      Array.isArray(value)
        ? value.filter(
            (v): v is number => typeof v === "number" && Number.isFinite(v),
          )
        : [];
    return {
      talents: ids(data.talents),
      opportunities: ids(data.opportunities),
      applications: Array.isArray(data.applications)
        ? data.applications.filter(
            (a: ApplicationSubmission) =>
              a &&
              typeof a.opportunityId === "number" &&
              typeof a.submittedAt === "string",
          )
        : [],
    };
  } catch {
    return { talents: [], opportunities: [], applications: [] };
  }
}

export const SavedProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [savedOpportunityIds, setSavedOpportunityIds] = useState<number[]>(
    () => readDemoState().opportunities,
  );
  const [savedTalentIds, setSavedTalentIds] = useState<number[]>(
    () => readDemoState().talents,
  );
  const [applications, setApplications] = useState<ApplicationSubmission[]>(
    () => readDemoState().applications,
  );

  useEffect(() => {
    try {
      localStorage.setItem(
        "teranga-demo-saved",
        JSON.stringify({
          talents: savedTalentIds,
          opportunities: savedOpportunityIds,
          applications,
        }),
      );
    } catch {
      /* Private browsing can disable local storage; in-memory interactions still work. */
    }
  }, [savedTalentIds, savedOpportunityIds, applications]);

  const toggleSaveOpportunity = (id: number) => {
    setSavedOpportunityIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const isOpportunitySaved = (id: number) => savedOpportunityIds.includes(id);

  const toggleSaveTalent = (id: number) => {
    setSavedTalentIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const removeSavedTalent = (id: number) => {
    setSavedTalentIds((prev) => prev.filter((item) => item !== id));
  };

  const isTalentSaved = (id: number) => savedTalentIds.includes(id);

  const submitApplication = (opportunityId: number, message?: string) => {
    setApplications((prev) => [
      ...prev.filter((a) => a.opportunityId !== opportunityId),
      {
        opportunityId,
        message,
        submittedAt: new Date().toISOString(),
      },
    ]);
  };

  const hasApplied = (opportunityId: number) =>
    applications.some((a) => a.opportunityId === opportunityId);

  return (
    <SavedContext.Provider
      value={{
        savedOpportunityIds,
        savedTalentIds,
        applications,
        toggleSaveOpportunity,
        isOpportunitySaved,
        toggleSaveTalent,
        removeSavedTalent,
        isTalentSaved,
        submitApplication,
        hasApplied,
      }}
    >
      {children}
    </SavedContext.Provider>
  );
};

export const useSaved = (): SavedContextType => {
  const context = useContext(SavedContext);
  if (!context) {
    throw new Error("useSaved must be used within a SavedProvider");
  }
  return context;
};
