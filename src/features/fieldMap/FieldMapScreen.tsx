import React, {useMemo, useState} from 'react';
import {Image, StyleSheet, Text, useWindowDimensions} from 'react-native';
import {ancientSites} from '../../domain/atlas/sites';
import type {AncientSite} from '../../domain/atlas/types';
import {MiniSiteRow} from '../../shared/components/Cards';
import {AppFrame, Panel, ScreenHeading} from '../../shared/components/Frame';
import {SiteMap} from '../../shared/components/SiteMap';
import {getMetrics} from '../../shared/design/responsive';
import {palette} from '../../shared/design/palette';
import {images} from '../../shared/media/images';

export function FieldMapScreen({
  isSaved,
  onToggleSaved,
  onOpenSite,
}: {
  isSaved: (id: string) => boolean;
  onToggleSaved: (id: string) => void;
  onOpenSite: (site: AncientSite) => void;
}) {
  const [selected, setSelected] = useState<AncientSite | undefined>();
  const {width, height} = useWindowDimensions();
  const metrics = getMetrics(width, height);

  const nearbyList = useMemo(() => {
    if (!selected) {
      return ancientSites.slice(0, 4);
    }

    return [
      selected,
      ...ancientSites.filter(site => site.kind === selected.kind && site.id !== selected.id),
    ].slice(0, 4);
  }, [selected]);

  return (
    <AppFrame withTabs>
      <ScreenHeading eyebrow="Location context" title="Atlas Map" />
      <Panel
        style={[
          styles.intro,
          {
            padding: metrics.tiny ? 10 : 12,
            marginBottom: metrics.gap,
          },
        ]}>
        <Image
          source={images.compassScene}
          resizeMode="contain"
          style={{
            width: metrics.tiny ? 104 : 132,
            height: metrics.tiny ? 98 : 122,
          }}
        />
        <Text style={styles.introText}>
          Tap a marker to focus a site. The list below updates into a compact
          route drawer, so the map remains useful even before opening a detail card.
        </Text>
      </Panel>
      <Panel style={{padding: metrics.tiny ? 8 : 10, marginBottom: metrics.gap}}>
        <SiteMap
          sites={ancientSites}
          selectedId={selected?.id}
          onSelect={setSelected}
        />
      </Panel>
      <Text style={styles.drawerTitle}>
        {selected ? `Selected: ${selected.name}` : 'Suggested starting points'}
      </Text>
      {nearbyList.map(site => (
        <MiniSiteRow
          key={site.id}
          site={site}
          saved={isSaved(site.id)}
          onSave={() => onToggleSaved(site.id)}
          onOpen={() => onOpenSite(site)}
        />
      ))}
    </AppFrame>
  );
}

const styles = StyleSheet.create({
  intro: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  introText: {
    flex: 1,
    color: palette.offWhite,
    fontSize: 13,
    lineHeight: 18,
    marginLeft: 8,
  },
  drawerTitle: {
    color: palette.gold,
    fontSize: 13,
    lineHeight: 17,
    fontWeight: '900',
    textTransform: 'uppercase',
    marginBottom: 10,
  },
});
