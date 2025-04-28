import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { styled } from 'nativewind';

const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledText = styled(Text);

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export function Button({
  title,
  onPress,
  variant = 'primary',
  className = '',
}: ButtonProps) {
  const baseClasses = 'px-4 py-2 rounded-lg items-center';
  const variantClasses = variant === 'primary'
    ? 'bg-blue-500'
    : 'bg-gray-200';

  return (
    <StyledTouchableOpacity
      onPress={onPress}
      className={`${baseClasses} ${variantClasses} ${className}`}
    >
      <StyledText
        className={variant === 'primary' ? 'text-white' : 'text-gray-800'}
      >
        {title}
      </StyledText>
    </StyledTouchableOpacity>
  );
} 