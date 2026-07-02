import React, {useEffect, useRef} from 'react';
import {
  Animated,
  ImageBackground,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {palette} from '../../shared/design/palette';
import {images} from '../../shared/media/images';

export function LaunchScreen({onFinish}: {onFinish: () => void}) {
  const spin = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.timing(spin, {
        toValue: 1,
        duration: 950,
        useNativeDriver: true,
      }),
    );
    const timer = setTimeout(onFinish, 1500);

    animation.start();

    return () => {
      animation.stop();
      clearTimeout(timer);
    };
  }, [onFinish, spin]);

  const rotate = spin.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <ImageBackground
      source={images.launchBackdrop}
      resizeMode="cover"
      style={styles.background}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
      <View style={styles.scrim}>
        <Text style={styles.title}>Lost Ruins Pharaoh Sands</Text>
        <Text style={styles.subtitle}>Field atlas loading</Text>
        <Animated.View style={[styles.spinner, {transform: [{rotate}]}]} />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: palette.ink,
  },
  scrim: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(16,21,28,0.28)',
    padding: 24,
  },
  title: {
    color: palette.white,
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '900',
    textAlign: 'center',
  },
  subtitle: {
    color: palette.parchment,
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '800',
    marginTop: 8,
    textTransform: 'uppercase',
  },
  spinner: {
    width: 58,
    height: 58,
    borderRadius: 29,
    borderWidth: 5,
    borderColor: 'rgba(255,255,255,0.28)',
    borderTopColor: palette.gold,
    borderRightColor: palette.teal,
    marginTop: 26,
  },
});
