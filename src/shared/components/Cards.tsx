import React from 'react';
import {
  Image,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import type {
  AncientSite,
  FieldFact,
  StoryEntry,
} from '../../domain/atlas/types';
import {getMetrics} from '../design/responsive';
import {palette} from '../design/palette';
import {ActionButton, Panel} from './Frame';
import {SaveToggle} from './SaveToggle';

const preview = (text: string, length = 160) =>
  text.length > length ? `${text.slice(0, length).trim()}...` : text;

export function shareText(title: string, message: string) {
  Share.share({title, message: `${title}\n\n${message}`}).catch(
    () => undefined,
  );
}

export function SiteCard({
  site,
  saved,
  visited,
  onSave,
  onVisited,
  onOpen,
  compact = false,
}: {
  site: AncientSite;
  saved: boolean;
  visited: boolean;
  onSave: () => void;
  onVisited: () => void;
  onOpen: () => void;
  compact?: boolean;
}) {
  const {width, height} = useWindowDimensions();
  const metrics = getMetrics(width, height);
  const imageHeight = compact
    ? metrics.tiny
      ? 118
      : 136
    : metrics.tiny
      ? 136
      : metrics.compact
        ? 164
        : 190;

  return (
    <Panel style={[styles.card, {marginBottom: metrics.gap}]}>
      <Image source={site.image} style={[styles.siteImage, {height: imageHeight}]} />
      <View style={styles.topActions}>
        <SaveToggle active={saved} onPress={onSave} />
      </View>
      <View style={{padding: metrics.cardPadding}}>
        <View style={styles.kickerRow}>
          <Text style={styles.kicker}>{site.era}</Text>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={onVisited}
            style={[styles.visitedBadge, visited && styles.visitedActive]}>
            <Text style={[styles.visitedText, visited && styles.visitedActiveText]}>
              {visited ? 'Visited' : 'Mark visit'}
            </Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.cardTitle} numberOfLines={2}>
          {site.name}
        </Text>
        <Text style={styles.meta}>
          {site.coordinates} - {site.stayTime}
        </Text>
        <Text
          style={[
            styles.body,
            {
              fontSize: metrics.tiny ? 13 : 14,
              lineHeight: metrics.tiny ? 17 : 19,
            },
          ]}>
          {preview(site.description, metrics.tiny ? 126 : compact ? 145 : 178)}
        </Text>
        <View style={styles.highlights}>
          {site.highlights.slice(0, compact ? 2 : 3).map(item => (
            <View key={item} style={styles.highlight}>
              <Text style={styles.highlightText}>{item}</Text>
            </View>
          ))}
        </View>
        <TouchableOpacity
          activeOpacity={0.84}
          onPress={onOpen}
          style={styles.learnLink}>
          <Text style={styles.learnText}>Open field card</Text>
          <Text style={styles.learnArrow}>{'>'}</Text>
        </TouchableOpacity>
      </View>
    </Panel>
  );
}

export function MiniSiteRow({
  site,
  saved,
  onSave,
  onOpen,
}: {
  site: AncientSite;
  saved: boolean;
  onSave: () => void;
  onOpen: () => void;
}) {
  const {width, height} = useWindowDimensions();
  const metrics = getMetrics(width, height);
  const size = metrics.tiny ? 74 : 88;

  return (
    <Panel
      style={[
        styles.miniRow,
        {
          padding: metrics.tiny ? 8 : 10,
          marginBottom: metrics.gap,
        },
      ]}>
      <Image source={site.image} style={[styles.miniImage, {width: size, height: size}]} />
      <TouchableOpacity activeOpacity={0.82} onPress={onOpen} style={styles.miniBody}>
        <Text style={styles.cardTitle} numberOfLines={1}>
          {site.name}
        </Text>
        <Text style={styles.meta} numberOfLines={1}>
          {site.shortName} - {site.visitWindow}
        </Text>
        <Text style={styles.miniText} numberOfLines={2}>
          {preview(site.description, 72)}
        </Text>
      </TouchableOpacity>
      <SaveToggle active={saved} onPress={onSave} label="Keep" />
    </Panel>
  );
}

export function FactCard({
  fact,
  saved,
  learned,
  onSave,
  onLearned,
}: {
  fact: FieldFact;
  saved: boolean;
  learned: boolean;
  onSave: () => void;
  onLearned: () => void;
}) {
  const {width, height} = useWindowDimensions();
  const metrics = getMetrics(width, height);

  return (
    <Panel
      style={[
        styles.factCard,
        {
          padding: metrics.tiny ? 12 : 16,
          marginBottom: metrics.gap,
        },
      ]}>
      <View style={styles.factHeader}>
        <View style={styles.factTitleWrap}>
          <Text style={styles.kicker}>{fact.category}</Text>
          <Text style={styles.cardTitle}>{fact.title}</Text>
        </View>
        <SaveToggle active={saved} onPress={onSave} />
      </View>
      <Text
        style={[
          styles.body,
          {
            fontSize: metrics.tiny ? 13 : 15,
            lineHeight: metrics.tiny ? 18 : 20,
          },
        ]}>
        {fact.text}
      </Text>
      <View style={styles.factFooter}>
        <Image
          source={fact.image}
          style={{
            width: metrics.tiny ? 98 : 124,
            height: metrics.tiny ? 78 : 96,
          }}
          resizeMode="contain"
        />
        <View style={styles.factButtons}>
          <ActionButton
            title={learned ? 'Learned' : 'Mark learned'}
            tone={learned ? 'green' : 'ghost'}
            onPress={onLearned}
            style={{minHeight: metrics.smallButtonHeight}}
          />
          <ActionButton
            title="Share"
            tone="coral"
            onPress={() => shareText(fact.title, fact.text)}
            style={{minHeight: metrics.smallButtonHeight}}
          />
        </View>
      </View>
    </Panel>
  );
}

export function StoryCard({
  story,
  saved,
  onSave,
  onOpen,
}: {
  story: StoryEntry;
  saved: boolean;
  onSave: () => void;
  onOpen: () => void;
}) {
  const {width, height} = useWindowDimensions();
  const metrics = getMetrics(width, height);

  return (
    <Panel style={[styles.card, {marginBottom: metrics.gap}]}>
      <Image
        source={story.image}
        style={[
          styles.siteImage,
          {height: metrics.tiny ? 132 : metrics.compact ? 158 : 182},
        ]}
      />
      <View style={styles.topActions}>
        <SaveToggle active={saved} onPress={onSave} />
      </View>
      <View style={{padding: metrics.cardPadding}}>
        <Text style={styles.kicker}>{story.readingMinutes} min read</Text>
        <Text style={styles.cardTitle}>{story.title}</Text>
        <Text style={styles.body}>{story.summary}</Text>
        <View style={styles.storyActions}>
          <ActionButton
            title="Read"
            onPress={onOpen}
            style={styles.storyButton}
          />
          <ActionButton
            title="Share"
            tone="coral"
            onPress={() => shareText(story.title, story.text)}
            style={styles.storyButton}
          />
        </View>
      </View>
    </Panel>
  );
}

export function EmptyState({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  return (
    <View style={styles.empty}>
      <Text style={styles.emptyTitle}>{title}</Text>
      <Text style={styles.emptyText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 14,
  },
  siteImage: {
    width: '100%',
    resizeMode: 'cover',
  },
  topActions: {
    position: 'absolute',
    right: 10,
    top: 10,
    zIndex: 2,
  },
  kickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 5,
  },
  kicker: {
    color: palette.gold,
    fontSize: 11,
    lineHeight: 15,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  cardTitle: {
    color: palette.white,
    fontSize: 18,
    lineHeight: 23,
    fontWeight: '900',
  },
  meta: {
    color: palette.muted,
    fontSize: 12,
    lineHeight: 17,
    marginTop: 4,
  },
  body: {
    color: palette.offWhite,
    fontSize: 14,
    lineHeight: 19,
    marginTop: 11,
  },
  highlights: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 12,
  },
  highlight: {
    borderRadius: 7,
    paddingHorizontal: 8,
    paddingVertical: 5,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: palette.line,
  },
  highlightText: {
    color: palette.offWhite,
    fontSize: 11,
    lineHeight: 14,
    fontWeight: '800',
  },
  learnLink: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    minHeight: 30,
    marginTop: 12,
  },
  learnText: {
    color: palette.gold,
    fontSize: 15,
    lineHeight: 19,
    fontWeight: '900',
  },
  learnArrow: {
    color: palette.gold,
    fontSize: 25,
    lineHeight: 26,
    marginLeft: 4,
  },
  visitedBadge: {
    minHeight: 30,
    borderRadius: 8,
    paddingHorizontal: 9,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: palette.line,
  },
  visitedActive: {
    backgroundColor: palette.green,
  },
  visitedText: {
    color: palette.white,
    fontSize: 11,
    lineHeight: 14,
    fontWeight: '900',
  },
  visitedActiveText: {
    color: palette.white,
  },
  miniRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  miniImage: {
    borderRadius: 8,
    marginRight: 10,
  },
  miniBody: {
    flex: 1,
    minWidth: 0,
    marginRight: 8,
  },
  miniText: {
    color: palette.offWhite,
    fontSize: 12,
    lineHeight: 16,
    marginTop: 4,
  },
  factCard: {
    marginBottom: 14,
  },
  factHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  factTitleWrap: {
    flex: 1,
  },
  factFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  factButtons: {
    flex: 1,
    gap: 8,
    marginLeft: 14,
  },
  storyActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
  },
  storyButton: {
    flex: 1,
  },
  empty: {
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 32,
  },
  emptyTitle: {
    color: palette.white,
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '900',
    textAlign: 'center',
  },
  emptyText: {
    color: palette.offWhite,
    fontSize: 15,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 10,
  },
});
