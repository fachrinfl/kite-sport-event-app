

import React from 'react';
import { View } from 'react-native';
import { ShimmerBox } from '../atoms/Shimmer';

export function SplashShimmer() {
  return (
    <View className="items-center justify-center">
      <ShimmerBox width={80} height={80} borderRadius={40} className="mb-4" />
      <ShimmerBox width={200} height={24} borderRadius={4} className="mb-2" />
      <ShimmerBox width={150} height={16} borderRadius={4} />
    </View>
  );
}

export function EventCardShimmer() {
  return (
    <View className="p-4 mb-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
      <View className="flex-row justify-between items-start mb-2">
        <View className="flex-1 mr-2">
          <ShimmerBox width="70%" height={20} borderRadius={4} className="mb-2" />
          <ShimmerBox width="40%" height={16} borderRadius={4} />
        </View>
        <ShimmerBox width={50} height={20} borderRadius={4} />
      </View>
      <ShimmerBox width="100%" height={16} borderRadius={4} className="mb-2" />
      <ShimmerBox width="100%" height={16} borderRadius={4} className="mb-2" />
      <View className="flex-row justify-between items-center mt-2">
        <ShimmerBox width={100} height={16} borderRadius={4} />
        <ShimmerBox width={120} height={16} borderRadius={4} />
      </View>
    </View>
  );
}

export function EventDetailShimmer() {
  return (
    <View className="p-4">
      <View className="mb-4 p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
        <ShimmerBox width="80%" height={28} borderRadius={4} className="mb-2" />
        <ShimmerBox width="50%" height={20} borderRadius={4} className="mb-4" />
        <ShimmerBox width="100%" height={16} borderRadius={4} className="mb-2" />
        <ShimmerBox width="100%" height={16} borderRadius={4} className="mb-2" />
        <ShimmerBox width="60%" height={16} borderRadius={4} />
      </View>
      <View className="mb-4 p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
        <ShimmerBox width="40%" height={20} borderRadius={4} className="mb-3" />
        {[1, 2, 3].map((i) => (
          <View key={i} className="flex-row items-center mb-2">
            <ShimmerBox width={40} height={40} borderRadius={20} className="mr-3" />
            <ShimmerBox width="70%" height={16} borderRadius={4} />
          </View>
        ))}
      </View>
    </View>
  );
}
