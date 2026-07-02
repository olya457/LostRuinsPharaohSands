import React from 'react';
import {
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import type {AncientSite} from '../../domain/atlas/types';
import {getMetrics} from '../design/responsive';
import {palette} from '../design/palette';
import {images} from '../media/images';

const bounds = {
  minLat: 21.8,
  maxLat: 31.3,
  minLng: 30.8,
  maxLng: 33.2,
};

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value));

const positionFor = (site: AncientSite) => {
  const left =
    ((site.longitude - bounds.minLng) / (bounds.maxLng - bounds.minLng)) * 100;
  const top =
    (1 - (site.latitude - bounds.minLat) / (bounds.maxLat - bounds.minLat)) *
    100;

  return {
    left: `${clamp(left, 8, 92)}%` as const,
    top: `${clamp(top, 8, 90)}%` as const,
  };
};

export function SiteMap({
  sites,
  selectedId,
  onSelect,
  compact = false,
}: {
  sites: AncientSite[];
  selectedId?: string;
  onSelect?: (site: AncientSite) => void;
  compact?: boolean;
}) {
  const {width, height} = useWindowDimensions();
  const metrics = getMetrics(width, height);
  const frameHeight = compact
    ? metrics.tiny
      ? 188
      : 230
    : metrics.tiny
      ? 260
      : metrics.compact
        ? 326
        : 396;

  return (
    <View style={[styles.frame, {height: frameHeight}]}>
      <ImageBackground
        source={images.nightPattern}
        resizeMode="cover"
        style={styles.mapCanvas}>
        <View style={styles.nile} />
        <View style={styles.delta} />
        <Text style={styles.northLabel}>Mediterranean</Text>
        <Text style={styles.southLabel}>Nubia</Text>
        {sites.map(site => (
          <Pressable
            key={site.id}
            accessibilityRole="button"
            accessibilityLabel={site.name}
            onPress={() => onSelect?.(site)}
            style={[
              styles.marker,
              positionFor(site),
              selectedId === site.id && styles.selectedMarker,
            ]}>
            <Text style={styles.markerText}>{site.shortName.slice(0, 1)}</Text>
          </Pressable>
        ))}
      </ImageBackground>
      <View pointerEvents="none" style={styles.tint} />
      <View pointerEvents="none" style={styles.badge}>
        <Text style={styles.badgeText}>Egypt field atlas</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#26313a',
  },
  mapCanvas: {
    flex: 1,
  },
  nile: {
    position: 'absolute',
    left: '56%',
    top: '6%',
    width: 18,
    height: '88%',
    borderRadius: 9,
    backgroundColor: 'rgba(29,154,161,0.72)',
    transform: [{rotate: '-4deg'}],
  },
  delta: {
    position: 'absolute',
    left: '39%',
    top: '2%',
    width: '38%',
    height: 58,
    borderRadius: 8,
    borderTopWidth: 28,
    borderLeftWidth: 60,
    borderRightWidth: 60,
    borderTopColor: 'rgba(29,154,161,0.62)',
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
  },
  marker: {
    position: 'absolute',
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -14,
    marginTop: -14,
    backgroundColor: palette.coral,
    borderWidth: 2,
    borderColor: palette.white,
  },
  selectedMarker: {
    width: 34,
    height: 34,
    borderRadius: 17,
    marginLeft: -17,
    marginTop: -17,
    backgroundColor: palette.gold,
  },
  markerText: {
    color: palette.ink,
    fontSize: 12,
    lineHeight: 15,
    fontWeight: '900',
  },
  northLabel: {
    position: 'absolute',
    left: 14,
    top: 52,
    color: palette.dim,
    fontSize: 11,
    lineHeight: 14,
    fontWeight: '800',
  },
  southLabel: {
    position: 'absolute',
    right: 14,
    bottom: 14,
    color: palette.dim,
    fontSize: 11,
    lineHeight: 14,
    fontWeight: '800',
  },
  tint: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(16,21,28,0.08)',
  },
  badge: {
    position: 'absolute',
    left: 12,
    top: 12,
    borderRadius: 7,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: 'rgba(16,21,28,0.72)',
    borderWidth: 1,
    borderColor: palette.line,
  },
  badgeText: {
    color: palette.white,
    fontSize: 12,
    lineHeight: 15,
    fontWeight: '900',
  },
});
