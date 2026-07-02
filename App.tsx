import React from 'react';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {LostRuinsApp} from './src/app/LostRuinsApp';

function App() {
  return (
    <SafeAreaProvider>
      <LostRuinsApp />
    </SafeAreaProvider>
  );
}

export default App;
