export interface RegionData {
  name: string;
  x: number;
  y: number;
  talents: number;
}

export interface FeedItem {
  id: number;
  joueurId: number;
  type: 'video' | 'stat';
  titre: string;
  thumb: string;
  vues: number;
  date: string;
  commentaires: number;
}

export interface SportOption {
  label: string;
  active: boolean;
}
