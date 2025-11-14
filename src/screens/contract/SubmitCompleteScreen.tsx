import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, typography, spacing } from '../../styles';
import { useContract } from '../../context/ContractContext';
import SubmitIcon from '../../assets/icons/submit.svg';

export default function SubmitCompleteScreen({ navigation }: any) {
  const { data } = useContract();

  const handleGoHome = () => {
    navigation.navigate('TenantHome');
  };

  return (
    <View style={styles.container}>
      {/* ✅ 중앙 아이콘 */}
      <View style={styles.iconWrapper}>
        <SubmitIcon width={180} height={180} />
      </View>

      {/* ✅ 메시지 */}
      <Text style={[typography.titleXL, styles.message]}>
        Your contract has been successfully submitted.
      </Text>

      {/* ✅ 버튼 (DraftCompleteScreen과 동일 스타일) */}
      <TouchableOpacity style={styles.button} onPress={handleGoHome}>
        <Text style={[typography.titleM, styles.buttonText]}>OK</Text>
      </TouchableOpacity>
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
  iconWrapper: {
    marginBottom: spacing.l,
    alignItems: 'center',
    justifyContent: 'center',
  },
  message: {
    color: colors.background,
    textAlign: 'center',
    marginBottom: spacing.xxl,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 30,
    paddingVertical: spacing.m,
    alignItems: 'center',
    justifyContent: 'center',
    width: '90%', // ✅ 하단 고정형
    position: 'absolute',
    bottom: spacing.xl,
  },
  buttonText: {
    color: colors.surface,
  },
});
