import React, {useMemo, useState} from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import {ActionButton, AppFrame, Panel} from '../../shared/components/Frame';
import {palette} from '../../shared/design/palette';
import {images} from '../../shared/media/images';

const slides = [
  {
    title: 'Build a personal field atlas',
    text: 'Explore pyramids, museums, and lost ruins with coordinates, visit timing, highlights, and saved notes under the new Lost Ruins Pharaoh Sands identity.',
    button: 'Begin',
    image: images.scribeHello,
    style: 'guide',
  },
  {
    title: 'Filter the archive your way',
    text: 'Search by place, era, description, or highlight. Mark what you have visited so the app becomes more useful each time you open it.',
    button: 'Continue',
    image: images.expeditionBoard,
    style: 'wide',
  },
  {
    title: 'Map the sites',
    text: 'Use the atlas map for quick location context, then open each field card for the full story and a compact checklist.',
    button: 'Map ready',
    image: images.compassScene,
    style: 'guide',
  },
  {
    title: 'Read, learn, and keep notes',
    text: 'Save stories, mark facts as learned, and add your own note to any site so the app has a real personal layer.',
    button: 'Next',
    image: images.storyScroll,
    style: 'scroll',
  },
  {
    title: 'Generate a route',
    text: 'Choose mood, pace, and company. Route Lab builds a local itinerary from site tags instead of simply showing a random place.',
    button: 'Open atlas',
    image: images.curatorPose,
    style: 'guide',
  },
];

export function WelcomeFlow({onDone}: {onDone: () => void}) {
  const [index, setIndex] = useState(0);
  const {width, height} = useWindowDimensions();
  const slide = slides[index];
  const isLast = index === slides.length - 1;
  const tiny = height < 700 || width < 360;
  const compact = height < 780 || width < 390;

  const metrics = useMemo(
    () => ({
      imageHeight:
        slide.style === 'wide'
          ? tiny
            ? 184
            : compact
              ? 224
              : 270
          : slide.style === 'scroll'
            ? tiny
              ? 214
              : compact
                ? 260
                : 310
            : tiny
              ? 220
              : compact
                ? 270
                : 322,
      panelPad: tiny ? 13 : 17,
      titleSize: tiny ? 17 : 19,
      textSize: tiny ? 13 : 14,
    }),
    [compact, slide.style, tiny],
  );

  const next = () => {
    if (isLast) {
      onDone();
    } else {
      setIndex(current => current + 1);
    }
  };

  return (
    <AppFrame
      contentStyle={{
        minHeight: '100%',
        justifyContent: 'flex-end',
        paddingTop: tiny ? 46 : 64,
      }}>
      <TouchableOpacity activeOpacity={0.82} onPress={onDone} style={styles.skip}>
        <Text style={styles.skipText}>SKIP</Text>
      </TouchableOpacity>
      <View style={styles.visual}>
        <Image
          source={slide.image}
          resizeMode="contain"
          style={[styles.image, {height: metrics.imageHeight}]}
        />
      </View>
      <Panel style={[styles.panel, {padding: metrics.panelPad}]}>
        <Text style={[styles.title, {fontSize: metrics.titleSize}]}>
          {slide.title}
        </Text>
        <Text
          style={[
            styles.text,
            {fontSize: metrics.textSize, lineHeight: tiny ? 18 : 20},
          ]}>
          {slide.text}
        </Text>
      </Panel>
      <ActionButton title={slide.button} onPress={next} style={styles.button} />
      <View style={styles.dots}>
        {slides.map((item, dotIndex) => (
          <View
            key={item.title}
            style={[styles.dot, dotIndex === index && styles.activeDot]}
          />
        ))}
      </View>
    </AppFrame>
  );
}

const styles = StyleSheet.create({
  skip: {
    position: 'absolute',
    right: 18,
    top: 70,
    zIndex: 2,
    minHeight: 34,
    justifyContent: 'center',
  },
  skipText: {
    color: palette.white,
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '900',
  },
  visual: {
    minHeight: 220,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  image: {
    width: '98%',
  },
  panel: {
    marginTop: 10,
  },
  title: {
    color: palette.white,
    lineHeight: 24,
    fontWeight: '900',
    textAlign: 'center',
  },
  text: {
    color: palette.offWhite,
    textAlign: 'center',
    marginTop: 10,
  },
  button: {
    width: '68%',
    alignSelf: 'center',
    marginTop: 18,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginTop: 16,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.34)',
  },
  activeDot: {
    backgroundColor: palette.gold,
  },
});
