import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, typography, spacing } from '../styles';
import UserTypeCard from '../components/UserTypeCard';

export default function SelectUserTypeScreen({ navigation }: any) {
  const [selected, setSelected] = useState<'tenant' | 'landlord' | null>(null);

  const handleSelect = (type: 'tenant' | 'landlord') => {
    setSelected(type);
    navigation.navigate(type === 'tenant' ? 'TenantHome' : 'LandlordHome');
  };

  return (
    <View style={styles.container}>
      <Text style={[typography.titleXL, styles.header]}>Select user type</Text>

      <UserTypeCard
        label="Tenant"
        icon={require('../assets/icons/tenant.png')}
        color={colors.primary}
        selected={selected === 'tenant'}
        onPress={() => handleSelect('tenant')}
      />

      <UserTypeCard
        label="Landlord"
        icon={require('../assets/icons/landlord.png')}
        color={colors.secondary}
        selected={selected === 'landlord'}
        onPress={() => handleSelect('landlord')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.l,
  },
  header: {
    color: '#111827',
    alignSelf: 'flex-start',
    marginLeft: spacing.m,
    marginBottom: spacing.l, // 제목과 카드 간 거리 넓힘
  },
});
