import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import { colors, typography, spacing } from '../styles';

// ✅ 아이콘 import
import DetachIcon from '../assets/icons/detach.svg';
import SwitchIcon from '../assets/icons/switch.svg';

export default function ProfileScreen({ navigation }: any) {
  const walletAddress = '0x2389nf3892n.....';

  const handleDetach = () => {
    // TODO: 지갑 연결 해제 로직
    console.log('Wallet detached');
  };

  const handleSwitchRole = () => {
    // TODO: 사용자 역할 전환 로직
    console.log('Switched to Landlord');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* 🔙 상단 헤더 */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backArrow}>{'←'}</Text>
          </TouchableOpacity>
          <Text style={[typography.titleL, styles.headerTitle]}>Profile</Text>
        </View>

        {/* 프로필 이미지 */}
        <View style={styles.profileImageContainer}>
          <View style={styles.profileCircle}>
            <View style={styles.profileInnerCircle} />
          </View>
        </View>

        {/* 지갑 주소 */}
        <Text style={styles.walletText}>{walletAddress}</Text>

        {/* 버튼 영역 */}
        <View style={styles.buttonGroup}>
          <TouchableOpacity style={styles.button} onPress={handleDetach}>
            <DetachIcon
              width={16}
              height={16}
              fill={colors.surface}
              style={{ marginRight: spacing.s }}
            />
            <Text style={styles.buttonText}>Detach Wallet</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button} onPress={handleSwitchRole}>
            <SwitchIcon
              width={16}
              height={16}
              fill={colors.surface}
              style={{ marginRight: spacing.s }}
            />
            <Text style={styles.buttonText}>Switch to Landlord</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    flex: 1,
    padding: spacing.l,
    marginTop: spacing.xl,
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginBottom: spacing.l,
  },
  backArrow: {
    marginBottom: spacing.xs,
    fontSize: 20,
    color: colors.background,
    marginRight: spacing.m,
  },
  headerTitle: {
    color: colors.background,
  },

  profileImageContainer: {
    marginTop: spacing.xl,
    marginBottom: spacing.l,
  },
  profileCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#CDE0FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInnerCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 6,
    borderColor: '#0038A8',
  },

  walletText: {
    color: colors.background,
    marginTop: spacing.m,
    fontSize: 15,
    marginBottom: spacing.xl,
  },

  buttonGroup: {
    width: '100%',
    alignItems: 'center',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: 30,
    paddingVertical: spacing.m,
    width: '90%',
    marginBottom: spacing.m,
  },
  buttonText: {
    color: colors.surface,
    fontSize: 15,
    fontWeight: '600',
  },
});
