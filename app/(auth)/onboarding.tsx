import { View, Text, TouchableOpacity, Dimensions, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { useState, useRef } from 'react';
import Animated, {
  useSharedValue,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  interpolate,
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');

const onboardingData = [
  {
    id: 1,
    title: 'Explore',
    subtitle: 'Exotic Destinations',
    description: 'Embark on a virtual journey through stunning destinations worldwide.',
    image: require('../../assets/images/Component 1.png'),
  },
  {
    id: 2,
    title: 'Discover',
    subtitle: 'Local Gems',
    description: 'Uncover hidden gems and local favorites recommended by fellow travelers.',
    image: require('../../assets/images/Component 1-1.png'),
  },
  {
    id: 3,
    title: 'Plan',
    subtitle: 'Your Perfect Trip',
    description: 'Create personalized itineraries tailored to your preferences and interests.',
    image: require('../../assets/images/Component 1-2.png'),
  },
  {
    id: 4,
    title: 'Capture and Share',
    subtitle: 'Memories',
    description: 'Preserve your travel memories with our in-app photo and journaling features.',
    image: require('../../assets/images/Component 1-3.png'),
  },
];

export default function Onboarding() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollX = useSharedValue(0);
  const flatListRef = useRef<any>(null);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollX.value = event.contentOffset.x;
    },
  });

  const handleNext = () => {
    if (currentIndex < onboardingData.length - 1) {
      flatListRef.current?.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      });
    } else {
      router.replace('/(auth)/login');
    }
  };

  const handleSkip = () => {
    router.replace('/(auth)/login');
  };

  return (
    <View className="flex-1 bg-white">
      {/* Skip Button - Top Right */}
      {currentIndex < onboardingData.length - 1 && (
        <View className="absolute top-16 py-2 px-4 rounded-2xl bg-gray-100 right-8 z-10">
          <TouchableOpacity onPress={handleSkip}>
            <Text className="text-gray-500 text-base font-medium">Skip</Text>
          </TouchableOpacity>
        </View>
      )}

      <Animated.FlatList
        ref={flatListRef}
        data={onboardingData}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        onMomentumScrollEnd={(event) => {
          const index = Math.round(event.nativeEvent.contentOffset.x / width);
          setCurrentIndex(index);
        }}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item, index }) => (
          <OnboardingItem item={item} index={index} scrollX={scrollX} />
        )}
      />

      {/* Pagination Dots */}
      <View className="flex-row justify-center items-center mb-8">
        {onboardingData.map((_, index) => {
          const dotStyle = useAnimatedStyle(() => {
            const inputRange = [
              (index - 1) * width,
              index * width,
              (index + 1) * width,
            ];
            const dotWidth = interpolate(
              scrollX.value,
              inputRange,
              [8, 24, 8]
            );
            const opacity = interpolate(
              scrollX.value,
              inputRange,
              [0.3, 1, 0.3]
            );
            return {
              width: dotWidth,
              opacity,
            };
          });

          return (
            <Animated.View
              key={index}
              className="h-2 rounded-full bg-blue-500 mx-1"
              style={dotStyle}
            />
          );
        })}
      </View>

      {/* Buttons */}
      <View className="px-8 pb-12">
        <TouchableOpacity
          onPress={handleNext}
          className="bg-blue-500 py-4 rounded-2xl"
        >
          <Text className="text-white text-center text-lg font-semibold tracking-wider">
            {currentIndex === onboardingData.length - 1 ? 'Get Started' : 'Next'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function OnboardingItem({ item, index, scrollX }: any) {
  const animatedStyle = useAnimatedStyle(() => {
    const inputRange = [
      (index - 1) * width,
      index * width,
      (index + 1) * width,
    ];
    const scale = interpolate(scrollX.value, inputRange, [0.8, 1, 0.8]);
    const opacity = interpolate(scrollX.value, inputRange, [0.5, 1, 0.5]);

    return {
      transform: [{ scale }],
      opacity,
    };
  });

  return (
    <View style={{ width }} className="flex-1 justify-center items-center px-8">
      <Animated.View style={animatedStyle} className="items-center">
        {/* Image */}
        <View className="w-64 h-64 justify-center items-center mb-8">
          <Image
            source={item.image}
            className="w-full h-full"
            resizeMode="contain"
          />
        </View>

        {/* Title */}
        <Text className="text-3xl font-bold text-gray-800 text-center mb-2">
          {item.title}
        </Text>

        {/* Subtitle */}
        <Text className="text-2xl font-semibold text-gray-700 text-center mb-4">
          {item.subtitle}
        </Text>

        {/* Description */}
        <Text className="text-base text-gray-600 text-center leading-6 px-4">
          {item.description}
        </Text>
      </Animated.View>
    </View>
  );
}
