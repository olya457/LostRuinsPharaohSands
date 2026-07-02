import React, {useEffect, useMemo, useState} from 'react';
import {
  Image,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import {storyEntries} from '../../domain/atlas/stories';
import type {StoryEntry} from '../../domain/atlas/types';
import {shareText, StoryCard} from '../../shared/components/Cards';
import {
  ActionButton,
  AppFrame,
  BackHeader,
  Panel,
  ScreenHeading,
} from '../../shared/components/Frame';
import {SaveToggle} from '../../shared/components/SaveToggle';
import {getMetrics} from '../../shared/design/responsive';
import {palette} from '../../shared/design/palette';

export function StoriesScreen({
  storyId,
  isSaved,
  onToggleSaved,
  onClearStory,
}: {
  storyId?: string;
  isSaved: (id: string) => boolean;
  onToggleSaved: (id: string) => void;
  onClearStory: () => void;
}) {
  const startStory = useMemo(
    () => storyEntries.find(story => story.id === storyId),
    [storyId],
  );
  const [selected, setSelected] = useState<StoryEntry | undefined>(startStory);

  useEffect(() => {
    setSelected(startStory);
  }, [startStory]);

  if (selected) {
    return (
      <StoryDetail
        story={selected}
        saved={isSaved(selected.id)}
        onToggleSaved={() => onToggleSaved(selected.id)}
        onBack={() => {
          setSelected(undefined);
          onClearStory();
        }}
      />
    );
  }

  return (
    <AppFrame withTabs>
      <ScreenHeading eyebrow="Reading archive" title="Stories" />
      {storyEntries.map(story => (
        <StoryCard
          key={story.id}
          story={story}
          saved={isSaved(story.id)}
          onSave={() => onToggleSaved(story.id)}
          onOpen={() => setSelected(story)}
        />
      ))}
    </AppFrame>
  );
}

function StoryDetail({
  story,
  saved,
  onToggleSaved,
  onBack,
}: {
  story: StoryEntry;
  saved: boolean;
  onToggleSaved: () => void;
  onBack: () => void;
}) {
  const {width, height} = useWindowDimensions();
  const metrics = getMetrics(width, height);

  return (
    <AppFrame withTabs>
      <BackHeader title="Stories" onBack={onBack} />
      <Panel>
        <Image
          source={story.image}
          style={[
            styles.detailImage,
            {height: metrics.tiny ? 150 : metrics.compact ? 178 : 210},
          ]}
        />
        <View style={{padding: metrics.cardPadding}}>
          <View style={styles.storyHeader}>
            <View style={styles.storyTitleWrap}>
              <Text style={styles.kicker}>{story.readingMinutes} min read</Text>
              <Text style={styles.title}>{story.title}</Text>
            </View>
            <SaveToggle active={saved} onPress={onToggleSaved} />
          </View>
          <Text style={styles.summary}>{story.summary}</Text>
          <Text
            style={[
              styles.text,
              {
                fontSize: metrics.tiny ? 13 : 14,
                lineHeight: metrics.tiny ? 18 : 20,
              },
            ]}>
            {story.text}
          </Text>
          <ActionButton
            title="Share story"
            tone="coral"
            onPress={() => shareText(story.title, story.text)}
            style={{marginTop: 16}}
          />
        </View>
      </Panel>
    </AppFrame>
  );
}

const styles = StyleSheet.create({
  detailImage: {
    width: '100%',
    resizeMode: 'cover',
  },
  storyHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  storyTitleWrap: {
    flex: 1,
  },
  kicker: {
    color: palette.gold,
    fontSize: 11,
    lineHeight: 15,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  title: {
    color: palette.white,
    fontSize: 21,
    lineHeight: 27,
    fontWeight: '900',
    marginTop: 2,
  },
  summary: {
    color: palette.muted,
    fontSize: 13,
    lineHeight: 19,
    fontWeight: '700',
    marginTop: 12,
  },
  text: {
    color: palette.offWhite,
    marginTop: 14,
  },
});
