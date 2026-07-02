import type {ImageSourcePropType} from 'react-native';

export type SiteKind = 'pyramid' | 'museum' | 'remnant';

export type MainTab =
  | 'discover'
  | 'map'
  | 'notes'
  | 'stories'
  | 'route'
  | 'library';

export type LibraryKind = 'sites' | 'facts' | 'stories';

export type AncientSite = {
  id: string;
  name: string;
  shortName: string;
  kind: SiteKind;
  coordinates: string;
  latitude: number;
  longitude: number;
  era: string;
  visitWindow: string;
  stayTime: string;
  highlights: string[];
  routeTags: string[];
  description: string;
  image: ImageSourcePropType;
};

export type FieldFact = {
  id: string;
  title: string;
  category: string;
  text: string;
  image: ImageSourcePropType;
};

export type StoryEntry = {
  id: string;
  title: string;
  summary: string;
  readingMinutes: number;
  text: string;
  image: ImageSourcePropType;
};

export type RouteMood =
  | 'Classic wonders'
  | 'Quiet study'
  | 'Hidden remnants'
  | 'River light';

export type RoutePace = 'Light' | 'Balanced' | 'Full day';

export type RouteCompany = 'Solo' | 'Together' | 'Family';

export type RouteProfile = {
  mood: RouteMood;
  pace: RoutePace;
  company: RouteCompany;
};

export type PlannedRoute = {
  id: string;
  title: string;
  subtitle: string;
  siteIds: string[];
  estimatedHours: string;
  tips: string[];
};

export type LibraryState = {
  sites: string[];
  facts: string[];
  stories: string[];
  visitedSites: string[];
  learnedFacts: string[];
  notes: Record<string, string>;
  lastRoute?: PlannedRoute;
};
