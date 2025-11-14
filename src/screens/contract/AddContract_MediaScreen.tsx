import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, typography, spacing } from '../../styles';
import { useContract } from '../../context/ContractContext';

export default function AddContract_MediaScreen({ navigation }: any) {
  const { updateData } = useContract();

  const handleSkip = () => {
    updateData({ media: [] });
  navigation.navigate('DraftComplete');
  };

  return (
    <View style={styles.container}>
      <Text style={[typography.titleXL, styles.title]}>
        Add photos or videos (optional)
      </Text>

      <View style={styles.boxPlaceholder}>
        <Text style={[typography.bodyL, { color: '#9CA3AF' }]}>Upload feature coming soon</Text>
      </View>

      <TouchableOpacity style={[styles.button, { opacity: 1 }]} onPress={handleSkip}>
        <Text style={[typography.titleM, styles.buttonText]}>Skip</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.surface, padding: spacing.l, justifyContent: 'space-between' },
  title: { color: colors.background, marginTop: spacing.xl, marginBottom: spacing.l },
  boxPlaceholder: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FAFAFA',
  },
  button: { backgroundColor: colors.primary, borderRadius: 30, paddingVertical: spacing.m, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.l },
  buttonText: { color: colors.surface },
});
