import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native';
import { colors, typography, spacing } from '../../styles';
import { useContract } from '../../context/ContractContext';

export default function AddContract_DateScreen({ navigation }: any) {
  const { data, updateData } = useContract();
  const [date, setDate] = useState(data.date || '');

  const handleNext = () => {
    updateData({ date });
    navigation.navigate('AddContract_TenantWallet');
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <Text style={[typography.titleXL, styles.title]}>
          Enter the contract date.
        </Text>

        <View style={styles.inputContainer}>
          <Text style={[typography.label, styles.label]}>Date</Text>
          <TextInput
            style={[
              styles.input,
              date ? styles.inputFilled : styles.inputEmpty,
            ]}
            placeholder="YYYY.MM.DD"
            placeholderTextColor="#9CA3AF"
            value={date}
            onChangeText={setDate}
          />
        </View>

        <TouchableOpacity
          style={[styles.button, { opacity: date ? 1 : 0.4 }]}
          onPress={handleNext}
          disabled={!date}
        >
          <Text style={[typography.titleM, styles.buttonText]}>Next</Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
    padding: spacing.l,
    justifyContent: 'space-between',
  },
  title: {
    color: colors.background,
    marginTop: spacing.xl,
    marginBottom: spacing.l,
  },
  inputContainer: { flex: 1 },
  label: { color: colors.secondary, marginBottom: spacing.s },
  input: {
    borderWidth: 1.5,
    borderRadius: 10,
    paddingVertical: spacing.m,
    paddingHorizontal: spacing.m,
    fontSize: 17,
    backgroundColor: '#FFFFFF',
  },
  inputEmpty: { borderColor: '#E5E7EB' },
  inputFilled: { borderColor: colors.secondary },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 30,
    paddingVertical: spacing.m,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.l,
  },
  buttonText: { color: colors.surface },
});
