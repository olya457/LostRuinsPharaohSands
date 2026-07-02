import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {fieldFacts} from '../../domain/atlas/facts';
import {FactCard} from '../../shared/components/Cards';
import {AppFrame, Panel, ScreenHeading} from '../../shared/components/Frame';
import {palette} from '../../shared/design/palette';

export function KnowledgeScreen({
  isSaved,
  isLearned,
  onToggleSaved,
  onToggleLearned,
}: {
  isSaved: (id: string) => boolean;
  isLearned: (id: string) => boolean;
  onToggleSaved: (id: string) => void;
  onToggleLearned: (id: string) => void;
}) {
  const learnedCount = fieldFacts.filter(fact => isLearned(fact.id)).length;
  const percent = Math.round((learnedCount / fieldFacts.length) * 100);

  return (
    <AppFrame withTabs>
      <ScreenHeading eyebrow="Compact archive" title="Field Notes" />
      <Panel style={styles.progress}>
        <View style={styles.progressRing}>
          <Text style={styles.progressNumber}>{percent}%</Text>
        </View>
        <View style={styles.progressCopy}>
          <Text style={styles.progressTitle}>Learning tracker</Text>
          <Text style={styles.progressText}>
            {learnedCount} of {fieldFacts.length} notes marked as learned.
            Saving a note keeps it available in your Library.
          </Text>
        </View>
      </Panel>
      {fieldFacts.map(fact => (
        <FactCard
          key={fact.id}
          fact={fact}
          saved={isSaved(fact.id)}
          learned={isLearned(fact.id)}
          onSave={() => onToggleSaved(fact.id)}
          onLearned={() => onToggleLearned(fact.id)}
        />
      ))}
    </AppFrame>
  );
}

const styles = StyleSheet.create({
  progress: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    marginBottom: 14,
  },
  progressRing: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 5,
    borderColor: palette.teal,
    backgroundColor: 'rgba(255,255,255,0.08)',
    marginRight: 14,
  },
  progressNumber: {
    color: palette.white,
    fontSize: 18,
    lineHeight: 23,
    fontWeight: '900',
  },
  progressCopy: {
    flex: 1,
  },
  progressTitle: {
    color: palette.white,
    fontSize: 18,
    lineHeight: 23,
    fontWeight: '900',
  },
  progressText: {
    color: palette.offWhite,
    fontSize: 13,
    lineHeight: 18,
    marginTop: 5,
  },
});
