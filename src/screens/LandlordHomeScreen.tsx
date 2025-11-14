import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, typography, spacing } from '../styles';
import ContractList from '../components/ContractList';

export default function LandlordHomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={[typography.titleM, styles.header]}>ProofIN</Text>
      <ContractList />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
    paddingTop: spacing.xl,
  },
  header: {
    alignSelf: 'center',
    marginBottom: spacing.m,
    color: colors.background,
  },
});
