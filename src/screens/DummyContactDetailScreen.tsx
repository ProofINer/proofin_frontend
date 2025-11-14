import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { colors, typography, spacing } from '../styles';

export default function DummyContractDetailScreen({ navigation }: any) {
  const handleGoBack = () => navigation.goBack();

  // ✅ 더미 데이터 교체
  const contract = {
    id: 8,
    title: '수원 영통구 망포동 87-4',
    desc: '신축 아파트 임대 계약',
    address: '경기도 수원시 영통구 망포동 87-4',
    date: '2025.06.02',
    tenantWallet: '0xE03A82D92A912Af5D0e20B...',
    landlordWallet: '0xF0CA71C8EE48AA7C3C92B3...',
    details: '보증금 3000만 원, 월세 100만 원, 관리비 별도',
    status: 'Confirmed',
    images: [],
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* 🔙 상단 헤더 */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleGoBack}>
          <Text style={styles.backArrow}>{'←'}</Text>
        </TouchableOpacity>
        <Text style={[typography.titleL, styles.title]}>{contract.title}</Text>
        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>{contract.status}</Text>
        </View>
      </View>

      {/* 이미지 섹션 */}
      <View style={styles.imageSection}>
        <View style={styles.imageLarge} />
        <View style={styles.imageSmall} />
      </View>

      <TouchableOpacity>
        <Text style={styles.showAll}>Show all</Text>
      </TouchableOpacity>

      {/* 계약 정보 */}
      <View style={styles.infoSection}>
        <Text style={[typography.label, styles.label]}>Address</Text>
        <Text style={styles.value}>{contract.address}</Text>

        <Text style={[typography.label, styles.label]}>Date</Text>
        <Text style={styles.value}>{contract.date}</Text>

        <Text style={[typography.label, styles.label]}>
          Tenant Wallet Address
        </Text>
        <Text style={styles.value}>{contract.tenantWallet}</Text>

        <Text style={[typography.label, styles.label]}>
          Landlord Wallet Address
        </Text>
        <Text style={styles.value}>{contract.landlordWallet}</Text>

        <Text style={[typography.label, styles.label]}>Contract Details</Text>
        <Text style={styles.details}>{contract.details}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
    padding: spacing.l,
  },

  header: {
    marginTop: spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.l,
  },
  backArrow: {
    fontSize: 20,
    color: colors.background,
  },
  title: {
    color: colors.background,
    flex: 1,
    textAlign: 'center',
    fontWeight: '600',
  },
  statusBadge: {
    backgroundColor: colors.primary,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  statusText: {
    color: colors.surface,
    fontSize: 12,
    fontWeight: '500',
  },

  imageSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.s,
  },
  imageLarge: {
    flex: 1,
    height: 140,
    backgroundColor: '#AFC9FF',
    borderRadius: 16,
    marginRight: spacing.s,
  },
  imageSmall: {
    width: 80,
    height: 140,
    backgroundColor: '#AFC9FF',
    borderRadius: 40,
  },
  showAll: {
    alignSelf: 'flex-end',
    color: colors.secondary,
    fontSize: 13,
    marginBottom: spacing.m,
  },

  infoSection: {
    marginTop: spacing.s,
  },
  label: {
    color: colors.secondary,
    marginTop: spacing.m,
    marginBottom: spacing.xs,
  },
  value: {
    color: colors.background,
    fontSize: 15,
  },
  details: {
    color: colors.background,
    fontSize: 15,
    lineHeight: 22,
    marginTop: spacing.xs,
    marginBottom: spacing.xl,
  },
});
