import {Platform} from 'react-native';

export const palette = {
  ink: '#10151c',
  inkSoft: 'rgba(16, 21, 28, 0.9)',
  panel: 'rgba(21, 34, 43, 0.92)',
  panelAlt: 'rgba(42, 49, 52, 0.9)',
  parchment: '#fff3d5',
  muted: '#d9cfbb',
  line: 'rgba(255, 243, 213, 0.18)',
  gold: '#e2b65a',
  teal: '#1d9aa1',
  tealDark: '#0d616a',
  coral: '#c76552',
  green: '#4f9b63',
  white: '#ffffff',
  offWhite: 'rgba(255,255,255,0.78)',
  dim: 'rgba(255,255,255,0.56)',
};

export const layout = {
  maxWidth: 446,
  radius: 8,
  topInset: Platform.OS === 'android' ? 30 : 56,
  navBottom: Platform.OS === 'android' ? 28 : 18,
  navHeight: 70,
};

export const raisedShadow = {
  shadowColor: '#04070a',
  shadowOffset: {width: 0, height: 10},
  shadowOpacity: 0.24,
  shadowRadius: 18,
  elevation: 10,
};
