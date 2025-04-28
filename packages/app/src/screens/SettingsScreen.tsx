import React from 'react';
import { View, Text, Switch } from 'react-native';
import { styled } from 'nativewind';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { Button } from '../components/Button';
import { useSettingsStore } from '../stores/settingsStore';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledSwitch = styled(Switch);

type SettingsScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Settings'>;

export default function SettingsScreen() {
  const navigation = useNavigation<SettingsScreenNavigationProp>();
  const { darkMode, toggleDarkMode } = useSettingsStore();

  return (
    <StyledView className="flex-1 bg-white p-4">
      <StyledView className="mb-4">
        <StyledText className="text-lg font-semibold mb-2">
          Dark Mode
        </StyledText>
        <StyledSwitch
          value={darkMode}
          onValueChange={toggleDarkMode}
          className="mb-4"
        />
      </StyledView>
      <Button
        title="Go Back"
        onPress={() => navigation.goBack()}
        variant="primary"
      />
    </StyledView>
  );
} 