export type ApplicationStatus =
  | 'Nouvelle'
  | 'À étudier'
  | 'Présélectionnée'
  | 'Invitée'
  | 'Refusée';

export interface CandidateApplication {
  id: string;
  opportunityId: number;
  talentId: number;
  dateSoumission: string;
  statut: ApplicationStatus;
  messageCandidat?: string;
  notesInternes?: string;
  shortlistIds: string[];
}
