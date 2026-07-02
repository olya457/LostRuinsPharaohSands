import React from 'react';
import {
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
  ViewStyle,
} from 'react-native';
import {getMetrics} from '../design/responsive';
import {layout, palette, raisedShadow} from '../design/palette';
import {images} from '../media/images';

type FrameProps = {
  children: React.ReactNode;
  scroll?: boolean;
  withTabs?: boolean;
  centered?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
};

export function AppFrame({
  children,
  scroll = true,
  withTabs = false,
  centered = false,
  contentStyle,
}: FrameProps) {
  const {width, height} = useWindowDimensions();
  const metrics = getMetrics(width, height);
  const bottomPadding = withTabs ? metrics.bottomWithNav : 28;

  const content = (
    <View
      style={[
        styles.content,
        centered && styles.centered,
        {
          paddingBottom: bottomPadding,
          paddingHorizontal: metrics.horizontal,
          paddingTop: metrics.topInset,
        },
        contentStyle,
      ]}>
      {children}
    </View>
  );

  return (
    <ImageBackground
      source={images.shellBackdrop}
      resizeMode="cover"
      style={styles.background}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}>
        {scroll ? (
          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.scroll}>
            {content}
          </ScrollView>
        ) : (
          content
        )}
      </KeyboardAvoidingView>
    </ImageBackground>
  );
}

export function Panel({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  return <View style={[styles.panel, style]}>{children}</View>;
}

export function ScreenHeading({
  title,
  eyebrow,
}: {
  title: string;
  eyebrow?: string;
}) {
  const {width, height} = useWindowDimensions();
  const metrics = getMetrics(width, height);

  return (
    <View style={{marginBottom: metrics.gap}}>
      {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
      <Text
        style={[
          styles.heading,
          {fontSize: metrics.titleSize, lineHeight: metrics.titleLine},
        ]}>
        {title}
      </Text>
    </View>
  );
}

export function BackHeader({
  title,
  onBack,
}: {
  title: string;
  onBack: () => void;
}) {
  const {width, height} = useWindowDimensions();
  const metrics = getMetrics(width, height);

  return (
    <View style={[styles.backRow, {marginBottom: metrics.gap}]}>
      <TouchableOpacity
        activeOpacity={0.82}
        accessibilityRole="button"
        accessibilityLabel="Go back"
        onPress={onBack}
        style={styles.backButton}>
        <Text style={styles.backGlyph}>{'<'}</Text>
      </TouchableOpacity>
      <Text style={styles.backTitle} numberOfLines={1}>
        {title}
      </Text>
    </View>
  );
}

export function ActionButton({
  title,
  onPress,
  tone = 'teal',
  disabled = false,
  style,
}: {
  title: string;
  onPress: () => void;
  tone?: 'teal' | 'gold' | 'coral' | 'green' | 'ghost';
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const {width, height} = useWindowDimensions();
  const metrics = getMetrics(width, height);
  const colors = {
    teal: palette.teal,
    gold: palette.gold,
    coral: palette.coral,
    green: palette.green,
    ghost: 'rgba(255,255,255,0.08)',
  };

  return (
    <TouchableOpacity
      activeOpacity={0.84}
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled}
      style={[
        styles.action,
        {
          minHeight: metrics.buttonHeight,
          backgroundColor: disabled
            ? 'rgba(255,255,255,0.16)'
            : colors[tone],
        },
        tone === 'ghost' && styles.ghostAction,
        style,
      ]}>
      <Text style={[styles.actionText, disabled && styles.disabledText]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

export function ToggleChip({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.82}
      accessibilityRole="button"
      onPress={onPress}
      style={[styles.chip, active && styles.activeChip]}>
      <Text
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.78}
        style={[styles.chipText, active && styles.activeChipText]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  background: {
    flex: 1,
    backgroundColor: palette.ink,
  },
  scroll: {
    flexGrow: 1,
  },
  content: {
    width: '100%',
    maxWidth: layout.maxWidth,
    alignSelf: 'center',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
  },
  panel: {
    borderRadius: layout.radius,
    borderWidth: 1,
    borderColor: palette.line,
    backgroundColor: palette.panel,
    overflow: 'hidden',
    ...raisedShadow,
  },
  eyebrow: {
    color: palette.gold,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '900',
    letterSpacing: 0,
    textTransform: 'uppercase',
    textAlign: 'center',
    marginBottom: 4,
  },
  heading: {
    color: palette.white,
    fontWeight: '900',
    textAlign: 'center',
  },
  backRow: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.panel,
    borderWidth: 1,
    borderColor: palette.line,
    marginRight: 10,
  },
  backGlyph: {
    color: palette.white,
    fontSize: 32,
    lineHeight: 36,
    fontWeight: '700',
  },
  backTitle: {
    flex: 1,
    color: palette.white,
    fontSize: 22,
    lineHeight: 27,
    fontWeight: '900',
  },
  action: {
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
  },
  ghostAction: {
    borderWidth: 1,
    borderColor: palette.line,
  },
  actionText: {
    color: palette.white,
    fontSize: 15,
    lineHeight: 19,
    fontWeight: '900',
    textAlign: 'center',
  },
  disabledText: {
    color: palette.dim,
  },
  chip: {
    flex: 1,
    minHeight: 42,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: palette.line,
  },
  activeChip: {
    backgroundColor: palette.teal,
    borderColor: 'rgba(255,255,255,0.34)',
  },
  chipText: {
    color: palette.offWhite,
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '800',
    textAlign: 'center',
  },
  activeChipText: {
    color: palette.white,
  },
});
