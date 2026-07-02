import React, {useCallback, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import type {AncientSite, MainTab, StoryEntry} from '../domain/atlas/types';
import {
  readOnboardingComplete,
  useTravelerLibrary,
  writeOnboardingComplete,
} from '../domain/library/useTravelerLibrary';
import {DiscoveryScreen} from '../features/discovery/DiscoveryScreen';
import {FieldMapScreen} from '../features/fieldMap/FieldMapScreen';
import {KnowledgeScreen} from '../features/knowledge/KnowledgeScreen';
import {LibraryScreen} from '../features/library/LibraryScreen';
import {LaunchScreen} from '../features/onboarding/LaunchScreen';
import {WelcomeFlow} from '../features/onboarding/WelcomeFlow';
import {RouteLabScreen} from '../features/routeLab/RouteLabScreen';
import {SiteDetailScreen} from '../features/site/SiteDetailScreen';
import {StoriesScreen} from '../features/stories/StoriesScreen';
import {BottomTabs} from '../shared/components/BottomTabs';

type Stage = 'launch' | 'welcome' | 'main';

export function LostRuinsApp() {
  const [stage, setStage] = useState<Stage>('launch');
  const [activeTab, setActiveTab] = useState<MainTab>('discover');
  const [detail, setDetail] = useState<{site: AncientSite; source: MainTab}>();
  const [storyId, setStoryId] = useState<string | undefined>();
  const library = useTravelerLibrary();

  const finishLaunch = useCallback(async () => {
    const complete = await readOnboardingComplete().catch(() => false);
    setStage(complete ? 'main' : 'welcome');
  }, []);

  const finishWelcome = useCallback(async () => {
    await writeOnboardingComplete().catch(() => undefined);
    setStage('main');
  }, []);

  const openSite = useCallback(
    (site: AncientSite) => {
      setStoryId(undefined);
      setDetail({site, source: activeTab});
    },
    [activeTab],
  );

  const openStory = useCallback((story: StoryEntry) => {
    setDetail(undefined);
    setStoryId(story.id);
    setActiveTab('stories');
  }, []);

  const selectTab = useCallback((tab: MainTab) => {
    setDetail(undefined);
    setActiveTab(tab);
    if (tab !== 'stories') {
      setStoryId(undefined);
    }
  }, []);

  if (stage === 'launch') {
    return <LaunchScreen onFinish={finishLaunch} />;
  }

  if (stage === 'welcome') {
    return <WelcomeFlow onDone={finishWelcome} />;
  }

  const activeNav = detail?.source ?? activeTab;
  const screen = detail ? (
    <SiteDetailScreen
      site={detail.site}
      saved={library.isSaved('sites', detail.site.id)}
      visited={library.isVisited(detail.site.id)}
      note={library.library.notes[detail.site.id] ?? ''}
      onToggleSaved={() => library.toggleSaved('sites', detail.site.id)}
      onToggleVisited={() => library.toggleVisited(detail.site.id)}
      onSaveNote={note => library.saveNote(detail.site.id, note)}
      onBack={() => setDetail(undefined)}
    />
  ) : activeTab === 'discover' ? (
    <DiscoveryScreen
      isSaved={id => library.isSaved('sites', id)}
      isVisited={library.isVisited}
      onToggleSaved={id => library.toggleSaved('sites', id)}
      onToggleVisited={library.toggleVisited}
      onOpenSite={openSite}
    />
  ) : activeTab === 'map' ? (
    <FieldMapScreen
      isSaved={id => library.isSaved('sites', id)}
      onToggleSaved={id => library.toggleSaved('sites', id)}
      onOpenSite={openSite}
    />
  ) : activeTab === 'notes' ? (
    <KnowledgeScreen
      isSaved={id => library.isSaved('facts', id)}
      isLearned={library.isLearned}
      onToggleSaved={id => library.toggleSaved('facts', id)}
      onToggleLearned={library.toggleLearned}
    />
  ) : activeTab === 'stories' ? (
    <StoriesScreen
      storyId={storyId}
      isSaved={id => library.isSaved('stories', id)}
      onToggleSaved={id => library.toggleSaved('stories', id)}
      onClearStory={() => setStoryId(undefined)}
    />
  ) : activeTab === 'route' ? (
    <RouteLabScreen
      lastRoute={library.library.lastRoute}
      isSaved={id => library.isSaved('sites', id)}
      onToggleSaved={id => library.toggleSaved('sites', id)}
      onOpenSite={openSite}
      onSaveRoute={library.saveRoute}
    />
  ) : (
    <LibraryScreen
      library={library.library}
      hasAnySaved={library.hasAnySaved}
      isSaved={library.isSaved}
      isLearned={library.isLearned}
      onToggleSaved={library.toggleSaved}
      onToggleLearned={library.toggleLearned}
      onOpenSite={openSite}
      onOpenStory={openStory}
    />
  );

  return (
    <View style={styles.root}>
      {screen}
      <BottomTabs active={activeNav} onSelect={selectTab} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
