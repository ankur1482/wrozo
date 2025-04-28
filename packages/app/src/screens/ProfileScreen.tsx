import React from 'react';
import { View, Text } from 'react-native';
import { styled } from 'nativewind';
import { useRoute, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

const StyledView = styled(View);
const StyledText = styled(Text);

type ProfileScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Profile'>;
type ProfileScreenRouteProp = RouteProp<RootStackParamList, 'Profile'>;

export default function ProfileScreen() {
  const route = useRoute<ProfileScreenRouteProp>();
  const navigation = useNavigation<ProfileScreenNavigationProp>();
  const { userId } = route.params;

  return (
    <StyledView className="flex-1 items-center justify-center bg-white p-4">
      <StyledText className="text-2xl font-bold mb-4">
        Profile Screen
      </StyledText>
      <StyledText className="text-lg mb-4">
        User ID: {userId}
      </StyledText>
      <Button
        title="Go Back"
        onPress={() => navigation.goBack()}
        variant="primary"
      />
    </StyledView>
  );
} 