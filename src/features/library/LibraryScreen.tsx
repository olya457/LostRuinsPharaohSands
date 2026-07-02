import React, {useMemo, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {fieldFacts} from '../../domain/atlas/facts';
import {ancientSites, getSiteById} from '../../domain/atlas/sites';
import {storyEntries} from '../../domain/atlas/stories';
import type {
  AncientSite,
  LibraryKind,
  LibraryState,
  StoryEntry,
} from '../../domain/atlas/types';
import {
  EmptyState,
  FactCard,
  MiniSiteRow,
  StoryCard,
} from '../../shared/components/Cards';
import {AppFrame, Panel, ScreenHeading, ToggleChip} from '../../shared/components/Frame';
import {palette} from '../../shared/design/palette';

const modes: Array<{id: LibraryKind | 'visited' | 'notes' | 'route'; label: string}> = [
  {id: 'sites', label: 'Sites'},
  {id: 'facts', label: 'Facts'},
  {id: 'stories', label: 'Stories'},
  {id: 'visited', label: 'Visited'},
  {id: 'notes', label: 'Notes'},
  {id: 'route', label: 'Route'},
];

type Mode = (typeof modes)[number]['id'];

export function LibraryScreen({
  library,
  hasAnySaved,
  isSaved,
  isLearned,
  onToggleSaved,
  onToggleLearned,
  onOpenSite,
  onOpenStory,
}: {
  library: LibraryState;
  hasAnySaved: boolean;
  isSaved: (kind: LibraryKind, id: string) => boolean;
  isLearned: (id: string) => boolean;
  onToggleSaved: (kind: LibraryKind, id: string) => void;
  onToggleLearned: (id: string) => void;
  onOpenSite: (site: AncientSite) => void;
  onOpenStory: (story: StoryEntry) => void;
}) {
  const [mode, setMode] = useState<Mode>('sites');

  const savedSites = useMemo(
    () => ancientSites.filter(site => library.sites.includes(site.id)),
    [library.sites],
  );
  const savedFacts = useMemo(
    () => fieldFacts.filter(fact => library.facts.includes(fact.id)),
    [library.facts],
  );
  const savedStories = useMemo(
    () => storyEntries.filter(story => library.stories.includes(story.id)),
    [library.stories],
  );
  const visitedSites = useMemo(
    () => ancientSites.filter(site => library.visitedSites.includes(site.id)),
    [library.visitedSites],
  );
  const notedSites = useMemo(
    () =>
      Object.entries(library.notes)
        .map(([siteId, note]) => ({site: getSiteById(siteId), note}))
        .filter((item): item is {site: AncientSite; note: string} =>
          Boolean(item.site),
        ),
    [library.notes],
  );
  const routeSites = useMemo(
    () =>
      library.lastRoute
        ? library.lastRoute.siteIds
            .map(id => getSiteById(id))
            .filter((site): site is AncientSite => Boolean(site))
        : [],
    [library.lastRoute],
  );

  return (
    <AppFrame withTabs>
      <ScreenHeading eyebrow="Your saved work" title="Library" />
      <View style={styles.modeGrid}>
        {modes.map(item => (
          <View key={item.id} style={styles.modeCell}>
            <ToggleChip
              label={item.label}
              active={mode === item.id}
              onPress={() => setMode(item.id)}
            />
          </View>
        ))}
      </View>
      {!hasAnySaved ? (
        <EmptyState
          title="Your archive is empty"
          text="Save sites, mark facts as learned, build a route, or add notes from a field card."
        />
      ) : null}
      {mode === 'sites' ? (
        savedSites.length ? (
          savedSites.map(site => (
            <MiniSiteRow
              key={site.id}
              site={site}
              saved={isSaved('sites', site.id)}
              onSave={() => onToggleSaved('sites', site.id)}
              onOpen={() => onOpenSite(site)}
            />
          ))
        ) : (
          <EmptyState title="No saved sites" text="Save places from Discover or Map." />
        )
      ) : null}
      {mode === 'facts' ? (
        savedFacts.length ? (
          savedFacts.map(fact => (
            <FactCard
              key={fact.id}
              fact={fact}
              saved={isSaved('facts', fact.id)}
              learned={isLearned(fact.id)}
              onSave={() => onToggleSaved('facts', fact.id)}
              onLearned={() => onToggleLearned(fact.id)}
            />
          ))
        ) : (
          <EmptyState title="No saved facts" text="Save notes from Field Notes." />
        )
      ) : null}
      {mode === 'stories' ? (
        savedStories.length ? (
          savedStories.map(story => (
            <StoryCard
              key={story.id}
              story={story}
              saved={isSaved('stories', story.id)}
              onSave={() => onToggleSaved('stories', story.id)}
              onOpen={() => onOpenStory(story)}
            />
          ))
        ) : (
          <EmptyState title="No saved stories" text="Save stories while reading." />
        )
      ) : null}
      {mode === 'visited' ? (
        visitedSites.length ? (
          visitedSites.map(site => (
            <MiniSiteRow
              key={site.id}
              site={site}
              saved={isSaved('sites', site.id)}
              onSave={() => onToggleSaved('sites', site.id)}
              onOpen={() => onOpenSite(site)}
            />
          ))
        ) : (
          <EmptyState title="No visited marks" text="Open a field card and mark a site visited." />
        )
      ) : null}
      {mode === 'notes' ? (
        notedSites.length ? (
          notedSites.map(item => (
            <Panel key={item.site.id} style={styles.noteCard}>
              <Text style={styles.noteTitle}>{item.site.name}</Text>
              <Text style={styles.noteText}>{item.note}</Text>
              <Text style={styles.noteLink} onPress={() => onOpenSite(item.site)}>
                Open field card
              </Text>
            </Panel>
          ))
        ) : (
          <EmptyState title="No notes yet" text="Add a note from any site detail screen." />
        )
      ) : null}
      {mode === 'route' ? (
        library.lastRoute ? (
          <Panel style={styles.routeCard}>
            <Text style={styles.noteTitle}>{library.lastRoute.title}</Text>
            <Text style={styles.routeSubtitle}>
              {library.lastRoute.subtitle} - {library.lastRoute.estimatedHours}
            </Text>
            {routeSites.map(site => (
              <MiniSiteRow
                key={site.id}
                site={site}
                saved={isSaved('sites', site.id)}
                onSave={() => onToggleSaved('sites', site.id)}
                onOpen={() => onOpenSite(site)}
              />
            ))}
          </Panel>
        ) : (
          <EmptyState title="No route saved" text="Build one in Route Lab." />
        )
      ) : null}
    </AppFrame>
  );
}

const styles = StyleSheet.create({
  modeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 14,
  },
  modeCell: {
    width: '31.8%',
  },
  noteCard: {
    padding: 14,
    marginBottom: 12,
  },
  noteTitle: {
    color: palette.white,
    fontSize: 18,
    lineHeight: 23,
    fontWeight: '900',
  },
  noteText: {
    color: palette.offWhite,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 8,
  },
  noteLink: {
    color: palette.gold,
    fontSize: 14,
    lineHeight: 19,
    fontWeight: '900',
    marginTop: 12,
  },
  routeCard: {
    padding: 14,
    marginBottom: 14,
  },
  routeSubtitle: {
    color: palette.muted,
    fontSize: 13,
    lineHeight: 18,
    marginTop: 5,
    marginBottom: 12,
  },
});
