import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { colors, typography, spacing } from '../styles';
import NotificationList from '../components/NotificationList';
import NotificationIcon from '../assets/icons/notification.svg';

export default function NotificationScreen({ navigation }: any) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* 🔙 상단 헤더 */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backArrow}>{'←'}</Text>
          </TouchableOpacity>
          <Text style={[typography.titleL, styles.headerTitle]}>Notifications</Text>
        </View>

        {/* 하드코딩된 알림 개수 */}
        <Text style={styles.notificationCount}>
          You have <Text style={{ color: colors.secondary }}>1 notifications.</Text>
        </Text>

        {/* 알림 리스트 */}
        <ScrollView contentContainerStyle={{ paddingBottom: spacing.xl }}>
          <NotificationList />
        </ScrollView>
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
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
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
  notificationCount: {
    color: '#9CA3AF',
    marginBottom: spacing.l,
  },
});
