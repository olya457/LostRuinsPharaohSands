import React, {useEffect, useState} from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import {ancientSites} from '../../domain/atlas/sites';
import type {AncientSite} from '../../domain/atlas/types';
import {shareText} from '../../shared/components/Cards';
import {
  ActionButton,
  AppFrame,
  BackHeader,
  Panel,
} from '../../shared/components/Frame';
import {SaveToggle} from '../../shared/components/SaveToggle';
import {SiteMap} from '../../shared/components/SiteMap';
import {getMetrics} from '../../shared/design/responsive';
import {palette} from '../../shared/design/palette';

export function SiteDetailScreen({
  site,
  saved,
  visited,
  note,
  onToggleSaved,
  onToggleVisited,
  onSaveNote,
  onBack,
}: {
  site: AncientSite;
  saved: boolean;
  visited: boolean;
  note: string;
  onToggleSaved: () => void;
  onToggleVisited: () => void;
  onSaveNote: (note: string) => void;
  onBack: () => void;
}) {
  const [showMap, setShowMap] = useState(false);
  const [draftNote, setDraftNote] = useState(note);
  const {width, height} = useWindowDimensions();
  const metrics = getMetrics(width, height);

  useEffect(() => {
    setDraftNote(note);
  }, [note, site.id]);

  return (
    <AppFrame withTabs>
      <BackHeader title="Field card" onBack={onBack} />
      <Panel>
        <Image
          source={site.image}
          style={[
            styles.image,
            {height: metrics.tiny ? 152 : metrics.compact ? 180 : 214},
          ]}
        />
        <View style={{padding: metrics.cardPadding}}>
          <View style={styles.headerRow}>
            <View style={styles.titleWrap}>
              <Text style={styles.kicker}>{site.era}</Text>
              <Text style={styles.title}>{site.name}</Text>
            </View>
            <SaveToggle active={saved} onPress={onToggleSaved} />
          </View>
          <Text style={styles.meta}>
            {site.coordinates} - {site.visitWindow} - {site.stayTime}
          </Text>
          <View style={styles.badgeRow}>
            {site.highlights.map(item => (
              <View key={item} style={styles.badge}>
                <Text style={styles.badgeText}>{item}</Text>
              </View>
            ))}
          </View>
          <Text
            style={[
              styles.description,
              {
                fontSize: metrics.tiny ? 13 : 14,
                lineHeight: metrics.tiny ? 18 : 20,
              },
            ]}>
            {site.description}
          </Text>
          {showMap ? (
            <View style={styles.mapWrap}>
              <SiteMap
                sites={ancientSites}
                selectedId={site.id}
                compact
                onSelect={() => undefined}
              />
            </View>
          ) : null}
          <View style={styles.actions}>
            <ActionButton
              title={visited ? 'Visited' : 'Mark visited'}
              tone={visited ? 'green' : 'ghost'}
              onPress={onToggleVisited}
              style={styles.action}
            />
            <ActionButton
              title={showMap ? 'Hide map' : 'Show map'}
              tone="gold"
              onPress={() => setShowMap(value => !value)}
              style={styles.action}
            />
          </View>
          <ActionButton
            title="Share field card"
            tone="coral"
            onPress={() => shareText(site.name, site.description)}
            style={styles.share}
          />
        </View>
      </Panel>
      <Panel style={[styles.notePanel, {padding: metrics.cardPadding}]}>
        <Text style={styles.noteTitle}>Personal note</Text>
        <TextInput
          value={draftNote}
          onChangeText={setDraftNote}
          placeholder="Write what to remember about this place..."
          placeholderTextColor="rgba(255,255,255,0.46)"
          multiline
          textAlignVertical="top"
          selectionColor={palette.gold}
          style={[
            styles.noteInput,
            {
              minHeight: metrics.tiny ? 92 : 116,
              fontSize: metrics.tiny ? 13 : 14,
            },
          ]}
        />
        <ActionButton
          title="Save note"
          onPress={() => onSaveNote(draftNote)}
          style={styles.share}
        />
      </Panel>
    </AppFrame>
  );
}

const styles = StyleSheet.create({
  image: {
    width: '100%',
    resizeMode: 'cover',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  titleWrap: {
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
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '900',
    marginTop: 2,
  },
  meta: {
    color: palette.muted,
    fontSize: 12,
    lineHeight: 17,
    marginTop: 7,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 12,
  },
  badge: {
    borderRadius: 7,
    paddingHorizontal: 8,
    paddingVertical: 5,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: palette.line,
  },
  badgeText: {
    color: palette.offWhite,
    fontSize: 11,
    lineHeight: 14,
    fontWeight: '800',
  },
  description: {
    color: palette.offWhite,
    marginTop: 14,
  },
  mapWrap: {
    borderRadius: 8,
    overflow: 'hidden',
    marginTop: 14,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
  },
  action: {
    flex: 1,
  },
  share: {
    marginTop: 10,
  },
  notePanel: {
    marginTop: 14,
    marginBottom: 14,
  },
  noteTitle: {
    color: palette.white,
    fontSize: 18,
    lineHeight: 23,
    fontWeight: '900',
  },
  noteInput: {
    color: palette.white,
    lineHeight: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: palette.line,
    backgroundColor: 'rgba(255,255,255,0.08)',
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginTop: 10,
  },
});
