import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { colors, typography, spacing } from '../../styles';
import { useContract } from '../../context/ContractContext';

export default function DraftCheckingScreen({ navigation }: any) {
  const { data } = useContract();

  const handleSubmitComplete = () => {
    navigation.navigate('SubmitComplete');
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={[typography.titleXL, styles.title]}>Check your draft.</Text>

      {/* Address */}
      <Text style={[typography.label, styles.label]}>Address</Text>
      <Text style={styles.value}>{data.address}</Text>

      {/* Date */}
      <Text style={[typography.label, styles.label]}>Contract Date</Text>
      <Text style={styles.value}>{data.date}</Text>

      {/* Tenant Wallet */}
      <Text style={[typography.label, styles.label]}>Tenant Wallet Address</Text>
      <Text style={styles.value}>{data.tenantWallet}</Text>

      {/* Landlord Wallet */}
      <Text style={[typography.label, styles.label]}>Landlord Wallet Address</Text>
      <Text style={styles.value}>{data.landlordWallet}</Text>

      {/* Contract Details */}
      <Text style={[typography.label, styles.label]}>Contract Details</Text>
      <Text style={styles.value}>{data.details}</Text>

      {/* Images (임시 placeholder) */}
      <Text style={[typography.label, styles.label]}>Images</Text>
      <View style={styles.imageRow}>
        {[1, 2, 3, 4].map((_, idx) => (
          <View key={idx} style={styles.imagePlaceholder} />
        ))}
      </View>

      {/* Go Home Button */}
      <TouchableOpacity style={styles.sendButton} onPress={handleSubmitComplete}>
        <Text style={styles.sendText}>Submit!</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
    padding: spacing.l,
  },
  title: {
    color: colors.background,
    marginBottom: spacing.l,
    marginTop: spacing.xl,
  },
  label: {
    color: colors.secondary,
    marginTop: spacing.m,
    marginBottom: spacing.xs,
  },
  value: {
    color: colors.background,
    fontSize: 16,
    marginBottom: spacing.s,
  },
  imageRow: {
    flexDirection: 'row',
    marginTop: spacing.s,
    marginBottom: spacing.l,
  },
  imagePlaceholder: {
    width: 50,
    height: 50,
    backgroundColor: '#E5E7EB',
    borderRadius: 8,
    marginRight: spacing.s,
  },
  sendButton: {
    backgroundColor: colors.primary,
    borderRadius: 30,
    paddingVertical: spacing.m,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.xl,
    marginBottom: spacing.l,
  },
  sendText: {
    color: colors.surface,
    ...typography.titleM,
  },
});
