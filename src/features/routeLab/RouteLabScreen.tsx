import React, {useMemo, useState} from 'react';
import {Image, StyleSheet, Text, useWindowDimensions, View} from 'react-native';
import {buildRoute} from '../../domain/atlas/routePlanner';
import {getSiteById} from '../../domain/atlas/sites';
import type {
  AncientSite,
  PlannedRoute,
  RouteCompany,
  RouteMood,
  RoutePace,
} from '../../domain/atlas/types';
import {MiniSiteRow} from '../../shared/components/Cards';
import {
  ActionButton,
  AppFrame,
  Panel,
  ScreenHeading,
  ToggleChip,
} from '../../shared/components/Frame';
import {getMetrics} from '../../shared/design/responsive';
import {palette} from '../../shared/design/palette';
import {images} from '../../shared/media/images';

const moods: RouteMood[] = [
  'Classic wonders',
  'Quiet study',
  'Hidden remnants',
  'River light',
];
const paces: RoutePace[] = ['Light', 'Balanced', 'Full day'];
const companies: RouteCompany[] = ['Solo', 'Together', 'Family'];

export function RouteLabScreen({
  lastRoute,
  isSaved,
  onToggleSaved,
  onOpenSite,
  onSaveRoute,
}: {
  lastRoute?: PlannedRoute;
  isSaved: (id: string) => boolean;
  onToggleSaved: (id: string) => void;
  onOpenSite: (site: AncientSite) => void;
  onSaveRoute: (route: PlannedRoute) => void;
}) {
  const [mood, setMood] = useState<RouteMood>('Classic wonders');
  const [pace, setPace] = useState<RoutePace>('Balanced');
  const [company, setCompany] = useState<RouteCompany>('Solo');
  const [route, setRoute] = useState<PlannedRoute | undefined>(lastRoute);
  const {width, height} = useWindowDimensions();
  const metrics = getMetrics(width, height);

  const routeSites = useMemo(
    () =>
      route
        ? route.siteIds
            .map(id => getSiteById(id))
            .filter((site): site is AncientSite => Boolean(site))
        : [],
    [route],
  );

  const createRoute = () => {
    const nextRoute = buildRoute({mood, pace, company});
    setRoute(nextRoute);
    onSaveRoute(nextRoute);
  };

  return (
    <AppFrame withTabs>
      <ScreenHeading eyebrow="Personal itinerary" title="Route Lab" />
      <Panel
        style={[
          styles.hero,
          {padding: metrics.tiny ? 10 : 12, marginBottom: metrics.gap},
        ]}>
        <Image
          source={images.curatorPose}
          resizeMode="contain"
          style={{
            width: metrics.tiny ? 112 : 140,
            height: metrics.tiny ? 100 : 126,
          }}
        />
        <Text style={styles.heroText}>
          Pick a route profile. The app scores sites by tags, pace, and company,
          then stores the latest itinerary in your Library.
        </Text>
      </Panel>
      <Panel style={[styles.form, {padding: metrics.cardPadding}]}>
        <Selector title="Mood" values={moods} active={mood} onSelect={setMood} />
        <Selector title="Pace" values={paces} active={pace} onSelect={setPace} />
        <Selector
          title="Company"
          values={companies}
          active={company}
          onSelect={setCompany}
        />
        <ActionButton title="Build route" onPress={createRoute} style={styles.build} />
      </Panel>
      {route ? (
        <Panel style={[styles.routePanel, {padding: metrics.cardPadding}]}>
          <Text style={styles.routeTitle}>{route.title}</Text>
          <Text style={styles.routeSubtitle}>
            {route.subtitle} - {route.estimatedHours}
          </Text>
          {routeSites.map((site, index) => (
            <View key={site.id} style={styles.routeStep}>
              <Text style={styles.stepNumber}>{index + 1}</Text>
              <View style={styles.stepBody}>
                <MiniSiteRow
                  site={site}
                  saved={isSaved(site.id)}
                  onSave={() => onToggleSaved(site.id)}
                  onOpen={() => onOpenSite(site)}
                />
              </View>
            </View>
          ))}
          <Text style={styles.tipTitle}>Route tips</Text>
          {route.tips.map(tip => (
            <Text key={tip} style={styles.tip}>
              - {tip}
            </Text>
          ))}
        </Panel>
      ) : null}
    </AppFrame>
  );
}

function Selector<T extends string>({
  title,
  values,
  active,
  onSelect,
}: {
  title: string;
  values: T[];
  active: T;
  onSelect: (value: T) => void;
}) {
  return (
    <View style={styles.selector}>
      <Text style={styles.selectorTitle}>{title}</Text>
      <View style={styles.selectorRow}>
        {values.map(value => (
          <ToggleChip
            key={value}
            label={value}
            active={active === value}
            onPress={() => onSelect(value)}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  heroText: {
    flex: 1,
    color: palette.offWhite,
    fontSize: 13,
    lineHeight: 18,
    marginLeft: 8,
  },
  form: {
    marginBottom: 14,
  },
  selector: {
    marginBottom: 14,
  },
  selectorTitle: {
    color: palette.gold,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '900',
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  selectorRow: {
    flexDirection: 'row',
    gap: 8,
  },
  build: {
    marginTop: 4,
  },
  routePanel: {
    marginBottom: 14,
  },
  routeTitle: {
    color: palette.white,
    fontSize: 21,
    lineHeight: 27,
    fontWeight: '900',
  },
  routeSubtitle: {
    color: palette.muted,
    fontSize: 13,
    lineHeight: 18,
    marginTop: 4,
    marginBottom: 12,
  },
  routeStep: {
    flexDirection: 'row',
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    overflow: 'hidden',
    color: palette.ink,
    backgroundColor: palette.gold,
    textAlign: 'center',
    textAlignVertical: 'center',
    fontSize: 14,
    lineHeight: 28,
    fontWeight: '900',
    marginTop: 10,
    marginRight: 8,
  },
  stepBody: {
    flex: 1,
  },
  tipTitle: {
    color: palette.gold,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '900',
    textTransform: 'uppercase',
    marginTop: 4,
    marginBottom: 6,
  },
  tip: {
    color: palette.offWhite,
    fontSize: 13,
    lineHeight: 18,
    marginTop: 3,
  },
});
