import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  Switch,
  StyleSheet,
} from 'react-native';
import { colors, typography, spacing } from '../styles';

// ✅ 아이콘 import
import NotificationIcon from '../assets/icons/notification.svg';
import DarkIcon from '../assets/icons/dark.svg';
import SendIcon from '../assets/icons/send.svg';

export default function SettingsScreen({ navigation }: any) {
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [darkModeEnabled, setDarkModeEnabled] = useState(false);

  const toggleNotifications = () =>
    setNotificationsEnabled((prev) => !prev);
  const toggleDarkMode = () => setDarkModeEnabled((prev) => !prev);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* 🔙 상단 헤더 */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backArrow}>{'←'}</Text>
          </TouchableOpacity>
          <Text style={[typography.titleL, styles.headerTitle]}>Settings</Text>
        </View>

        {/* 설정 리스트 */}
        <View style={styles.section}>
          {/* Notifications */}
          <View style={styles.row}>
            <View style={styles.iconText}>
              <NotificationIcon
                width={20}
                height={20}
                fill={colors.secondary}
                style={{ marginRight: spacing.m }}
              />
              <Text style={[typography.bodyL, styles.label]}>
                Notifications
              </Text>
            </View>
            <Switch
              trackColor={{ false: '#E5E7EB', true: colors.secondary }}
              thumbColor="#FFFFFF"
              ios_backgroundColor="#E5E7EB"
              onValueChange={toggleNotifications}
              value={notificationsEnabled}
            />
          </View>

          {/* Dark Mode */}
          <View style={styles.row}>
            <View style={styles.iconText}>
              <DarkIcon
                width={20}
                height={20}
                fill={colors.secondary}
                style={{ marginRight: spacing.m }}
              />
              <Text style={[typography.bodyL, styles.label]}>
                Dark Mode
              </Text>
            </View>
            <Switch
              trackColor={{ false: '#E5E7EB', true: colors.secondary }}
              thumbColor="#FFFFFF"
              ios_backgroundColor="#E5E7EB"
              onValueChange={toggleDarkMode}
              value={darkModeEnabled}
            />
          </View>

          {/* Send Feedback */}
          <TouchableOpacity
            style={styles.row}
            onPress={() => navigation.navigate('Feedback')}
          >
            <View style={styles.iconText}>
              <SendIcon
                width={20}
                height={20}
                fill={colors.secondary}
                style={{ marginRight: spacing.m }}
              />
              <Text style={[typography.bodyL, styles.label]}>
                Send Feedback
              </Text>
            </View>
            <Text style={styles.arrow}>›</Text>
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

  section: {
    marginTop: spacing.s,
    marginHorizontal: spacing.xs,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.m,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  iconText: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  label: {
    color: colors.background,
  },
  arrow: {
    fontSize: 20,
    color: '#9CA3AF',
  },
});
