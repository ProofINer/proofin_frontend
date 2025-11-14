import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Context
import { ContractProvider } from './context/ContractContext';

// Screens
import LoginScreen from './screens/LoginScreen';
import SelectUserTypeScreen from './screens/SelectUserTypeScreen';
import TenantHomeScreen from './screens/TenantHomeScreen';
import LandlordHomeScreen from './screens/LandlordHomeScreen';
import NotificationScreen from './screens/NotificationScreen';
import DummyContractDetailScreen from './screens/DummyContactDetailScreen';
import SettingsScreen from './screens/SettingsScreen';
import ProfileScreen from './screens/ProfileScreen';

// Add Contract Steps
import AddContract_AddressScreen from './screens/contract/AddContract_AddressScreen';
import AddContract_DateScreen from './screens/contract/AddContract_DateScreen';
import AddContract_TenantWalletScreen from './screens/contract/AddContract_TenantWalletScreen';
import AddContract_LandlordWalletScreen from './screens/contract/AddContract_LandlordWalletScreen';
import AddContract_DetailScreen from './screens/contract/AddContract_DetailScreen';
import AddContract_MediaScreen from './screens/contract/AddContract_MediaScreen';
import DraftCompleteScreen from './screens/contract/DraftCompleteScreen';
// import ReviewContractScreen from './screens/contract/ReviewContractScreen';
import DraftCheckingScreen from './screens/contract/DraftCheckingScreen';
import SubmitCompleteScreen from './screens/contract/SubmitCompleteScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <ContractProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {/* 최초 진입 */}
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="SelectUserType" component={SelectUserTypeScreen} />

          {/* 분기 페이지 */}
          <Stack.Screen name="TenantHome" component={TenantHomeScreen} />
          <Stack.Screen name="LandlordHome" component={LandlordHomeScreen} />
          <Stack.Screen name="Notification" component={NotificationScreen} />
          <Stack.Screen name="DummyContractDetail" component={DummyContractDetailScreen} />
          <Stack.Screen name="Settings" component={SettingsScreen} />
          <Stack.Screen name="Profile" component={ProfileScreen} />

          {/* 계약 작성 단계 */}
          <Stack.Screen name="AddContract_Address" component={AddContract_AddressScreen} />
          <Stack.Screen name="AddContract_Date" component={AddContract_DateScreen} />
          <Stack.Screen name="AddContract_TenantWallet" component={AddContract_TenantWalletScreen} />
          <Stack.Screen name="AddContract_LandlordWallet" component={AddContract_LandlordWalletScreen} />
          <Stack.Screen name="AddContract_Detail" component={AddContract_DetailScreen} />
          <Stack.Screen name="AddContract_Media" component={AddContract_MediaScreen} />
          <Stack.Screen name="DraftComplete" component={DraftCompleteScreen} />
          {/* <Stack.Screen name="ReviewContract" component={ReviewContractScreen} /> */}
          <Stack.Screen name="DraftChecking" component={DraftCheckingScreen} />
          <Stack.Screen name="SubmitComplete" component={SubmitCompleteScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </ContractProvider>
  );
}
