import React, { useEffect } from 'react';
import { View, useColorScheme } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';

interface ShimmerBoxProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  className?: string;
}

export function ShimmerBox({
  width = '100%',
  height = 20,
  borderRadius = 4,
  className = '',
}: ShimmerBoxProps) {
  const colorScheme = useColorScheme();
  const translateX = useSharedValue(-200);

  useEffect(() => {
    translateX.value = withRepeat(
      withTiming(400, {
        duration: 1500,
        easing: Easing.linear,
      }),
      -1,
      false
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
    };
  });

  const baseColor = colorScheme === 'dark' ? '#374151' : '#E5E7EB';
  const shimmerColor = colorScheme === 'dark' ? '#4B5563' : '#F3F4F6';

  return (
    <View
      style={{
        width,
        height,
        borderRadius,
        overflow: 'hidden',
        backgroundColor: baseColor,
      }}
      className={className}
    >
      <Animated.View
        style={[
          {
            width: '50%',
            height: '100%',
            backgroundColor: shimmerColor,
            opacity: 0.6,
          },
          animatedStyle,
        ]}
      />
    </View>
  );
}

interface ShimmerSkeletonProps {
  children: React.ReactNode;
}

export function ShimmerSkeleton({ children }: ShimmerSkeletonProps) {
  return <View className="relative">{children}</View>;
}
