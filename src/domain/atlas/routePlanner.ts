import {ancientSites} from './sites';
import type {AncientSite, PlannedRoute, RouteProfile} from './types';

const scoreSite = (site: AncientSite, profile: RouteProfile) => {
  const text = `${site.name} ${site.shortName} ${site.routeTags.join(' ')}`;
  let score = 0;

  if (profile.mood === 'Classic wonders' && /classic|pyramid|family/.test(text)) {
    score += 4;
  }
  if (profile.mood === 'Quiet study' && /quiet|study|indoor/.test(text)) {
    score += 4;
  }
  if (profile.mood === 'Hidden remnants' && /hidden|remnant|temple/.test(text)) {
    score += 4;
  }
  if (profile.mood === 'River light' && /river|sunset|sunrise/.test(text)) {
    score += 4;
  }
  if (profile.company === 'Family' && site.routeTags.includes('family')) {
    score += 2;
  }
  if (profile.company === 'Together' && site.routeTags.includes('together')) {
    score += 2;
  }
  if (profile.company === 'Solo' && /quiet|study|hidden/.test(text)) {
    score += 1;
  }

  return score;
};

const routeSizeByPace = {
  Light: 3,
  Balanced: 4,
  'Full day': 5,
};

const routeHoursByPace = {
  Light: '3-4 hours',
  Balanced: '5-6 hours',
  'Full day': '7-9 hours',
};

export const buildRoute = (profile: RouteProfile): PlannedRoute => {
  const count = routeSizeByPace[profile.pace];
  const ranked = [...ancientSites]
    .sort((a, b) => scoreSite(b, profile) - scoreSite(a, profile))
    .slice(0, count);

  const routeId = `${profile.mood}-${profile.pace}-${profile.company}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-');

  return {
    id: routeId,
    title: `${profile.mood} route`,
    subtitle: `${profile.pace} pace for ${profile.company.toLowerCase()} travelers`,
    siteIds: ranked.map(site => site.id),
    estimatedHours: routeHoursByPace[profile.pace],
    tips: [
      'Start outdoor stops early and keep indoor museums for the warmest part of the day.',
      'Save places before you go so the Library tab becomes your field checklist.',
      'Open each stop and add one short note after visiting to build a personal archive.',
    ],
  };
};
