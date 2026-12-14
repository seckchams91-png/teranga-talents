import { FeedItem } from '../types/common';
import { createVideoThumbSvg, COLOR_ACCENT } from '../utils/mediaGenerators';

export const FEED_ITEMS: FeedItem[] = [
  {
    id: 1,
    joueurId: 1,
    type: 'video',
    titre: 'Mon but en Ligue 1 — 3ème journée',
    thumb: createVideoThumbSvg(COLOR_ACCENT, 'Ligue 1 J3', '1:20'),
    vues: 1240,
    date: '2025-01-18',
    commentaires: 14,
  },
  {
    id: 2,
    joueurId: 3,
    type: 'video',
    titre: 'Entraînement — travail des appels',
    thumb: createVideoThumbSvg('#7c1a1a', 'Entraînement', '0:58'),
    vues: 820,
    date: '2025-01-17',
    commentaires: 7,
  },
  {
    id: 3,
    joueurId: 2,
    type: 'stat',
    titre: '4 passes décisives en 3 matchs',
    thumb: createVideoThumbSvg('#1a3a8f', 'Stats', '—'),
    vues: 530,
    date: '2025-01-16',
    commentaires: 3,
  },
];
