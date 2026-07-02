import AsyncStorage from '@react-native-async-storage/async-storage';
import {useCallback, useEffect, useMemo, useState} from 'react';
import type {
  LibraryKind,
  LibraryState,
  PlannedRoute,
} from '../atlas/types';

const libraryKey = '@lost_ruins_pharaoh_sands/library_v2';
const onboardingKey = '@lost_ruins_pharaoh_sands/onboarding_v2';

export const emptyLibrary: LibraryState = {
  sites: [],
  facts: [],
  stories: [],
  visitedSites: [],
  learnedFacts: [],
  notes: {},
};

const cleanStringArray = (value: unknown) =>
  Array.isArray(value) ? value.filter(item => typeof item === 'string') : [];

const normalizeLibrary = (value: string | null): LibraryState => {
  if (!value) {
    return emptyLibrary;
  }

  try {
    const parsed = JSON.parse(value) as Partial<LibraryState>;

    return {
      sites: cleanStringArray(parsed.sites),
      facts: cleanStringArray(parsed.facts),
      stories: cleanStringArray(parsed.stories),
      visitedSites: cleanStringArray(parsed.visitedSites),
      learnedFacts: cleanStringArray(parsed.learnedFacts),
      notes:
        parsed.notes && typeof parsed.notes === 'object'
          ? Object.fromEntries(
              Object.entries(parsed.notes).filter(
                ([, note]) => typeof note === 'string',
              ),
            )
          : {},
      lastRoute: parsed.lastRoute,
    };
  } catch {
    return emptyLibrary;
  }
};

export const readOnboardingComplete = async () => {
  const value = await AsyncStorage.getItem(onboardingKey);
  return value === 'true';
};

export const writeOnboardingComplete = async () => {
  await AsyncStorage.setItem(onboardingKey, 'true');
};

export function useTravelerLibrary() {
  const [library, setLibrary] = useState<LibraryState>(emptyLibrary);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let mounted = true;

    AsyncStorage.getItem(libraryKey)
      .then(value => {
        if (mounted) {
          setLibrary(normalizeLibrary(value));
        }
      })
      .catch(() => undefined)
      .finally(() => {
        if (mounted) {
          setReady(true);
        }
      });

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (ready) {
      AsyncStorage.setItem(libraryKey, JSON.stringify(library)).catch(
        () => undefined,
      );
    }
  }, [library, ready]);

  const isSaved = useCallback(
    (kind: LibraryKind, id: string) => library[kind].includes(id),
    [library],
  );

  const toggleSaved = useCallback((kind: LibraryKind, id: string) => {
    setLibrary(current => {
      const exists = current[kind].includes(id);
      return {
        ...current,
        [kind]: exists
          ? current[kind].filter(item => item !== id)
          : [id, ...current[kind]],
      };
    });
  }, []);

  const isVisited = useCallback(
    (id: string) => library.visitedSites.includes(id),
    [library.visitedSites],
  );

  const toggleVisited = useCallback((id: string) => {
    setLibrary(current => {
      const exists = current.visitedSites.includes(id);
      return {
        ...current,
        visitedSites: exists
          ? current.visitedSites.filter(item => item !== id)
          : [id, ...current.visitedSites],
      };
    });
  }, []);

  const isLearned = useCallback(
    (id: string) => library.learnedFacts.includes(id),
    [library.learnedFacts],
  );

  const toggleLearned = useCallback((id: string) => {
    setLibrary(current => {
      const exists = current.learnedFacts.includes(id);
      return {
        ...current,
        learnedFacts: exists
          ? current.learnedFacts.filter(item => item !== id)
          : [id, ...current.learnedFacts],
      };
    });
  }, []);

  const saveNote = useCallback((siteId: string, note: string) => {
    setLibrary(current => {
      const nextNotes = {...current.notes};
      const cleaned = note.trim();

      if (cleaned) {
        nextNotes[siteId] = cleaned;
      } else {
        delete nextNotes[siteId];
      }

      return {...current, notes: nextNotes};
    });
  }, []);

  const saveRoute = useCallback((route: PlannedRoute) => {
    setLibrary(current => ({...current, lastRoute: route}));
  }, []);

  const hasAnySaved = useMemo(
    () =>
      library.sites.length > 0 ||
      library.facts.length > 0 ||
      library.stories.length > 0 ||
      library.visitedSites.length > 0 ||
      Object.keys(library.notes).length > 0,
    [library],
  );

  return {
    library,
    ready,
    hasAnySaved,
    isSaved,
    toggleSaved,
    isVisited,
    toggleVisited,
    isLearned,
    toggleLearned,
    saveNote,
    saveRoute,
  };
}
