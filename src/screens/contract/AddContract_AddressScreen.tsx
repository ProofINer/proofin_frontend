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

export default function AddContract_AddressScreen({ navigation }: any) {
  const { data, updateData } = useContract();
  const [address, setAddress] = useState(data.address || '');

  const handleNext = () => {
    updateData({ address });
    navigation.navigate('AddContract_Date');
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* 제목 */}
        <Text style={[typography.titleXL, styles.title]}>
          Enter the property address.
        </Text>

        {/* 입력 필드 */}
        <View style={styles.inputContainer}>
          <Text style={[typography.label, styles.label]}>Address</Text>
          <TextInput
            style={[
              styles.input,
              address ? styles.inputFilled : styles.inputEmpty,
            ]}
            placeholder="Enter the address"
            placeholderTextColor="#9CA3AF"
            value={address}
            onChangeText={setAddress}
          />
        </View>

        {/* Submit 버튼 */}
        <TouchableOpacity
          style={[
            styles.button,
            { opacity: address ? 1 : 0.4 },
          ]}
          onPress={handleNext}
          disabled={!address}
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

  inputContainer: {
    flex: 1,
  },

  label: {
    color: colors.secondary,
    marginBottom: spacing.s,
  },

  input: {
    borderWidth: 1.5,
    borderRadius: 10,
    paddingVertical: spacing.m,
    paddingHorizontal: spacing.m,
    fontSize: 17,
    backgroundColor: '#FFFFFF',
  },
  inputEmpty: {
    borderColor: '#E5E7EB',
  },
  inputFilled: {
    borderColor: colors.secondary,
  },

  button: {
    backgroundColor: colors.primary,
    borderRadius: 30,
    paddingVertical: spacing.m,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.l,
  },
  buttonText: {
    color: colors.surface,
  },
});
