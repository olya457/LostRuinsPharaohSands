import React, {useMemo, useState} from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import {ancientSites, siteKindLabels, siteKindOrder} from '../../domain/atlas/sites';
import type {AncientSite, SiteKind} from '../../domain/atlas/types';
import {AppFrame, Panel, ScreenHeading, ToggleChip} from '../../shared/components/Frame';
import {EmptyState, SiteCard} from '../../shared/components/Cards';
import {getMetrics} from '../../shared/design/responsive';
import {palette} from '../../shared/design/palette';
import {images} from '../../shared/media/images';

export function DiscoveryScreen({
  isSaved,
  isVisited,
  onToggleSaved,
  onToggleVisited,
  onOpenSite,
}: {
  isSaved: (id: string) => boolean;
  isVisited: (id: string) => boolean;
  onToggleSaved: (id: string) => void;
  onToggleVisited: (id: string) => void;
  onOpenSite: (site: AncientSite) => void;
}) {
  const [kind, setKind] = useState<SiteKind>('pyramid');
  const [query, setQuery] = useState('');
  const {width, height} = useWindowDimensions();
  const metrics = getMetrics(width, height);

  const visitedCount = ancientSites.filter(site => isVisited(site.id)).length;
  const savedCount = ancientSites.filter(site => isSaved(site.id)).length;

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return ancientSites.filter(site => {
      if (site.kind !== kind) {
        return false;
      }

      if (!normalized) {
        return true;
      }

      return [
        site.name,
        site.shortName,
        site.era,
        site.description,
        site.highlights.join(' '),
      ]
        .join(' ')
        .toLowerCase()
        .includes(normalized);
    });
  }, [kind, query]);

  return (
    <AppFrame withTabs>
      <ScreenHeading
        eyebrow="Lost Ruins Pharaoh Sands"
        title="Discover"
      />
      <Panel
        style={[
          styles.summary,
          {
            padding: metrics.tiny ? 10 : 12,
            marginBottom: metrics.gap,
          },
        ]}>
        <Image
          source={images.papyrusKeeper}
          resizeMode="contain"
          style={{
            width: metrics.tiny ? 98 : 124,
            height: metrics.tiny ? 92 : 112,
          }}
        />
        <View style={styles.summaryText}>
          <Text style={styles.summaryTitle}>Field progress</Text>
          <Text style={styles.summaryLine}>
            {visitedCount} visited - {savedCount} saved - {ancientSites.length} total
          </Text>
          <Text style={styles.summaryHint}>
            Use filters, save locations, then open a card to keep your own notes.
          </Text>
        </View>
      </Panel>
      <View
        style={[
          styles.searchWrap,
          {
            minHeight: metrics.tiny ? 42 : 48,
            marginBottom: metrics.gap,
          },
        ]}>
        <Text style={styles.searchPrefix}>Search</Text>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="site, era, highlight..."
          placeholderTextColor="rgba(255,255,255,0.46)"
          autoCorrect={false}
          selectionColor={palette.gold}
          style={styles.search}
        />
        {query ? (
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel="Clear search"
            onPress={() => setQuery('')}
            style={styles.clear}>
            <Text style={styles.clearText}>Clear</Text>
          </TouchableOpacity>
        ) : null}
      </View>
      <View style={[styles.filters, {gap: metrics.tiny ? 7 : 10}]}>
        {siteKindOrder.map(item => (
          <ToggleChip
            key={item}
            label={siteKindLabels[item]}
            active={kind === item}
            onPress={() => setKind(item)}
          />
        ))}
      </View>
      <Text style={styles.resultLabel}>{filtered.length} places in this view</Text>
      {filtered.map(site => (
        <SiteCard
          key={site.id}
          site={site}
          saved={isSaved(site.id)}
          visited={isVisited(site.id)}
          onSave={() => onToggleSaved(site.id)}
          onVisited={() => onToggleVisited(site.id)}
          onOpen={() => onOpenSite(site)}
        />
      ))}
      {filtered.length === 0 ? (
        <EmptyState
          title="No matching places"
          text="Try a shorter word, another category, or clear the search field."
        />
      ) : null}
    </AppFrame>
  );
}

const styles = StyleSheet.create({
  summary: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  summaryText: {
    flex: 1,
    marginLeft: 10,
  },
  summaryTitle: {
    color: palette.white,
    fontSize: 18,
    lineHeight: 23,
    fontWeight: '900',
  },
  summaryLine: {
    color: palette.gold,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '900',
    marginTop: 4,
  },
  summaryHint: {
    color: palette.offWhite,
    fontSize: 12,
    lineHeight: 17,
    marginTop: 6,
  },
  searchWrap: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: palette.line,
    backgroundColor: palette.panel,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  searchPrefix: {
    color: palette.gold,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '900',
    textTransform: 'uppercase',
    marginRight: 10,
  },
  search: {
    flex: 1,
    minWidth: 0,
    color: palette.white,
    fontSize: 14,
    lineHeight: 18,
    padding: 0,
  },
  clear: {
    minHeight: 32,
    justifyContent: 'center',
    paddingLeft: 10,
  },
  clearText: {
    color: palette.teal,
    fontSize: 12,
    fontWeight: '900',
  },
  filters: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  resultLabel: {
    color: palette.muted,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '800',
    marginBottom: 10,
  },
});
