import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import SafeAreaWrapper from '../../components/SafeAreaWrapper';

export default function Auth() {
  const router = useRouter();

  const handleCreateAccount = () => {
    router.push('/(auth)/register');
  };

  const handleLogin = () => {
    router.push('/(auth)/login');
  };

  const handleGoogleLogin = () => {
    router.replace('/(tabs)/home');
  };

  const handleAppleLogin = () => {
    router.replace('/(tabs)/home');
  };

  return (
    <SafeAreaWrapper className="bg-white">
      <ScrollView className="flex-1 px-8 py-8" showsVerticalScrollIndicator={false}>
        <View className="flex-1 justify-between">
          {/* Top Section with Image and Text */}
          <View className="flex-1 justify-center items-center">
            {/* Illustration */}
            <View className="w-72 h-72 justify-center items-center mb-8">
              <Image
                source={require('../../assets/images/logo.png')}
                className="w-full h-full"
                resizeMode="contain"
              />
            </View>

            {/* Title */}
            <Text className="text-4xl font-bold text-gray-900 text-center mb-3">
              Keep on track
            </Text>
            <Text className="text-4xl font-bold text-gray-900 text-center mb-4">
              With Todo
            </Text>

            {/* Subtitle */}
            <Text className="text-base text-gray-500 text-center px-8">
              Make your task on track easily and seamlessly
            </Text>
          </View>

          {/* Bottom Section with Buttons */}
          <View className="gap-4">
            {/* Create Account Button */}
            <TouchableOpacity
              onPress={handleCreateAccount}
              className="bg-blue-500 py-4 rounded-full"
            >
              <Text className="text-white text-center text-lg font-semibold">
                Create Account
              </Text>
            </TouchableOpacity>

            {/* Already have account / Log in */}
            <View className="flex-row justify-center items-center gap-1 mb-2">
              <Text className="text-gray-600 text-base">
                Already have account?
              </Text>
              <TouchableOpacity onPress={handleLogin}>
                <Text className="text-blue-500 text-base font-semibold">
                  Log in
                </Text>
              </TouchableOpacity>
            </View>

            {/* Divider */}
            <View className="flex-row items-center my-2">
              <View className="flex-1 h-px bg-gray-300" />
              <Text className="mx-4 text-gray-500 text-sm">or continue with</Text>
              <View className="flex-1 h-px bg-gray-300" />
            </View>

            {/* Social Login Buttons */}
            <View className="gap-3 mt-2">
              {/* Continue with Google */}
              <TouchableOpacity
                onPress={handleGoogleLogin}
                className="bg-white border border-gray-300 py-4 px-6 rounded-xl flex-row items-center shadow-sm"
                style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 2 }}
              >
                <Image
                  source={require('../../assets/icons/icons8-google 2.png')}
                  className="w-8 h-8"
                  resizeMode="contain"
                />
                <Text className="flex-1 text-gray-900 text-center text-lg font-semibold">
                  Continue with Google
                </Text>
              </TouchableOpacity>

              {/* Continue with Apple */}
              <TouchableOpacity
                onPress={handleAppleLogin}
                className="bg-white border border-gray-300 py-4 px-6 rounded-2xl flex-row items-center shadow-sm"
                style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 2 }}
              >
                <Image
                  source={require('../../assets/icons/icons8-apple_logo 1.png')}
                  className="w-8 h-8"
                  resizeMode="contain"
                />
                <Text className="flex-1 text-gray-900 text-center text-lg font-semibold">
                  Continue with Apple
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaWrapper>
  );
}
