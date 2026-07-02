import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import type {MainTab} from '../../domain/atlas/types';
import {getMetrics} from '../design/responsive';
import {layout, palette, raisedShadow} from '../design/palette';

const tabs: Array<{id: MainTab; short: string; label: string}> = [
  {id: 'discover', short: 'Find', label: 'Discover'},
  {id: 'map', short: 'Map', label: 'Map'},
  {id: 'notes', short: 'Know', label: 'Field Notes'},
  {id: 'stories', short: 'Read', label: 'Stories'},
  {id: 'route', short: 'Plan', label: 'Route Lab'},
  {id: 'library', short: 'Saved', label: 'Library'},
];

export function BottomTabs({
  active,
  onSelect,
}: {
  active: MainTab;
  onSelect: (tab: MainTab) => void;
}) {
  const {width, height} = useWindowDimensions();
  const metrics = getMetrics(width, height);

  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.wrap,
        {
          left: metrics.horizontal,
          right: metrics.horizontal,
          bottom: metrics.navBottom,
        },
      ]}>
      <View
        style={[
          styles.nav,
          {
            height: metrics.navHeight,
            paddingHorizontal: metrics.tiny ? 5 : 8,
          },
        ]}>
        {tabs.map(tab => {
          const selected = active === tab.id;
          return (
            <TouchableOpacity
              key={tab.id}
              activeOpacity={0.82}
              accessibilityRole="button"
              accessibilityLabel={tab.label}
              onPress={() => onSelect(tab.id)}
              style={styles.item}>
              <View style={[styles.tile, selected && styles.selectedTile]}>
                <Text
                  numberOfLines={1}
                  adjustsFontSizeToFit
                  minimumFontScale={0.68}
                  style={[styles.short, selected && styles.selectedText]}>
                  {tab.short}
                </Text>
              </View>
              <View style={[styles.line, selected && styles.selectedLine]} />
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    alignItems: 'center',
  },
  nav: {
    width: '100%',
    maxWidth: layout.maxWidth - 24,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: palette.line,
    backgroundColor: palette.inkSoft,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    ...raisedShadow,
  },
  item: {
    flex: 1,
    minWidth: 0,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tile: {
    minWidth: 42,
    height: 32,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  selectedTile: {
    backgroundColor: palette.teal,
  },
  short: {
    color: palette.dim,
    fontSize: 11,
    lineHeight: 14,
    fontWeight: '900',
    textAlign: 'center',
  },
  selectedText: {
    color: palette.white,
  },
  line: {
    width: 18,
    height: 2,
    marginTop: 3,
    backgroundColor: 'transparent',
  },
  selectedLine: {
    backgroundColor: palette.gold,
  },
});
