import React, { useState } from 'react';
import { Contract } from '../types/contract';
import {
  SafeAreaView,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { colors, typography, spacing } from '../styles';
import ContractCard from '../components/ContractCard';

// ✅ SVG 아이콘
import NotificationIcon from '../assets/icons/notification.svg';
import SettingIcon from '../assets/icons/setting.svg';
import ProfileIcon from '../assets/icons/profile.svg';

export default function TenantHomeScreen({ navigation }: any) {
  const [status, setStatus] = useState<'All' | 'In Progress' | 'Confirmed'>('All');

  // ✅ 더미 계약 데이터 8개 (한국어 + 다양한 지역/날짜)
  const contracts: Contract[] = [
    {
      id: 1,
      title: '서울 마포구 연남동 123-45',
      desc: '1년 단기 임대 계약',
      address: '서울특별시 마포구 연남동 123-45',
      date: '2025.01.15',
      tenantWallet: '0xA2F34b90E12C457fAE56A9...',
      landlordWallet: '0xBC21F8C0312D74eCA09d3E...',
      details: '보증금 1000만 원, 월세 50만 원, 관리비 포함',
      status: 'In Progress',
      images: [],
    },
    {
      id: 2,
      title: '부산 해운대구 좌동 55-1',
      desc: '원룸 임대 계약',
      address: '부산광역시 해운대구 좌동 55-1',
      date: '2025.02.10',
      tenantWallet: '0x7C908D1bAA345cDb7fA34E...',
      landlordWallet: '0x93F57CA81eD32A9bCBF0C9...',
      details: '보증금 500만 원, 월세 45만 원, 관리비 별도',
      status: 'Confirmed',
      images: [],
    },
    {
      id: 3,
      title: '대전 유성구 봉명동 233-2',
      desc: '오피스텔 임대 계약',
      address: '대전광역시 유성구 봉명동 233-2',
      date: '2025.03.02',
      tenantWallet: '0x112ACb88FDE9a3C55C7C80...',
      landlordWallet: '0xE76b2AaCBA1D08bA102CA2...',
      details: '보증금 800만 원, 월세 60만 원, 관리비 5만 원',
      status: 'In Progress',
      images: [],
    },
    {
      id: 4,
      title: '광주 서구 치평동 442-7',
      desc: '투룸 전세 계약',
      address: '광주광역시 서구 치평동 442-7',
      date: '2025.03.25',
      tenantWallet: '0x51CBB1C9830a2eCc99D8f1...',
      landlordWallet: '0x13Fa912C0BDBd91bA72f12...',
      details: '전세금 1억 2000만 원, 관리비 없음',
      status: 'Confirmed',
      images: [],
    },
    {
      id: 5,
      title: '인천 연수구 송도동 12-9',
      desc: '오피스 임대 계약',
      address: '인천광역시 연수구 송도동 12-9',
      date: '2025.04.07',
      tenantWallet: '0x94E7FA110aCC78FfCb2E91...',
      landlordWallet: '0x71C2FfD64d43a7A88F31A2...',
      details: '보증금 2000만 원, 월세 90만 원, 부가세 별도',
      status: 'In Progress',
      images: [],
    },
    {
      id: 6,
      title: '제주 제주시 애월읍 하귀리 7-3',
      desc: '단독주택 임대 계약',
      address: '제주특별자치도 제주시 애월읍 하귀리 7-3',
      date: '2025.04.28',
      tenantWallet: '0xA32b09C4aA83B12fF3C019...',
      landlordWallet: '0x9b11F8f3C77B43bB3410FA...',
      details: '보증금 1500만 원, 월세 70만 원, 반려동물 가능',
      status: 'Confirmed',
      images: [],
    },
    {
      id: 7,
      title: '강릉 교동 201-5',
      desc: '전원주택 임대 계약',
      address: '강원특별자치도 강릉시 교동 201-5',
      date: '2025.05.10',
      tenantWallet: '0xFA7E19dB1B32eCa2aA13B8...',
      landlordWallet: '0x00E91D7BEE8A06aCF1FA40...',
      details: '보증금 1000만 원, 월세 60만 원, 관리비 포함',
      status: 'In Progress',
      images: [],
    },
    {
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
    },
  ];

  const filtered =
    status === 'All' ? contracts : contracts.filter((c) => c.status === status);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* 🔝 상단 헤더 */}
        <View style={styles.header}>
          <Text style={[typography.titleXL, styles.logoText]}>ProofIN</Text>
          <View style={styles.iconGroup}>
            <TouchableOpacity onPress={() => navigation.navigate('Notification')}>
              <NotificationIcon width={20} height={20} fill={`${colors.surface}E6`} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('Settings')}>
              <SettingIcon width={20} height={20} fill={`${colors.surface}E6`} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
              <ProfileIcon width={19} height={19} fill={`${colors.surface}E6`} />
            </TouchableOpacity>
          </View>
        </View>

        {/* 탭 메뉴 */}
        <View style={styles.tabs}>
          {['All', 'In Progress', 'Confirmed'].map((s) => (
            <TouchableOpacity
              key={s}
              onPress={() => setStatus(s as any)}
              style={[styles.tab, status === s && styles.tabActive]}
            >
              <Text
                style={[
                  typography.label,
                  { color: status === s ? colors.surface : colors.background },
                ]}
              >
                {s}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* 섹션 제목 */}
        <Text style={[typography.titleL, styles.sectionTitle]}>Contracts</Text>

        {/* 계약 목록 */}
        <ScrollView contentContainerStyle={{ paddingBottom: spacing.xl }}>
          {filtered.map((contract) => (
            <TouchableOpacity
              key={contract.id}
              onPress={() => navigation.navigate('ContractDetail', { contract })}
            >
              <ContractCard
                title={contract.title}
                desc={contract.desc}
                date={contract.date}
                status={contract.status as 'In Progress' | 'Confirmed'}
              />
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* ➕ 버튼 */}
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('AddContract_Address')}
        >
          <Text style={styles.addText}>＋</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  container: {
    flex: 1,
    backgroundColor: colors.surface,
    paddingTop: spacing.xxl,
    paddingHorizontal: spacing.xl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.m,
  },
  logoText: {
    color: colors.background,
    fontWeight: '600',
  },
  iconGroup: {
    flexDirection: 'row',
    gap: spacing.l,
  },
  tabs: {
    flexDirection: 'row',
    marginBottom: spacing.l,
  },
  tab: {
    paddingVertical: spacing.s,
    paddingHorizontal: spacing.m,
    borderRadius: 8,
    backgroundColor: '#E6EAEF',
    marginRight: spacing.s,
  },
  tabActive: {
    backgroundColor: colors.primary,
  },
  sectionTitle: {
    color: colors.background,
  },
  addButton: {
    position: 'absolute',
    bottom: spacing.l,
    right: spacing.l,
    backgroundColor: colors.primary,
    width: 54,
    height: 54,
    borderRadius: 27,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  addText: {
    color: colors.surface,
    fontSize: 28,
    lineHeight: 33,
    fontWeight: '700',
  },
});
