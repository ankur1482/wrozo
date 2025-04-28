import React from 'react';
import { View, Text } from 'react-native';
import { styled } from 'nativewind';
import { Button } from '../components/Button';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

const StyledView = styled(View);
const StyledText = styled(Text);

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

export default function HomeScreen() {
  const navigation = useNavigation<HomeScreenNavigationProp>();

  return (
    <StyledView className="flex-1 items-center justify-center bg-white p-4">
      <StyledText className="text-2xl font-bold mb-4">
        Welcome to Fullstack App
      </StyledText>
      <Button
        title="Go to Profile"
        onPress={() => navigation.navigate('Profile', { userId: '123' })}
        variant="primary"
        className="mb-4"
      />
      <Button
        title="Go to Settings"
        onPress={() => navigation.navigate('Settings')}
        variant="secondary"
      />
    </StyledView>
  );
} 