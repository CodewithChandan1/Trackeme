import { View, Text, TextInput, TouchableOpacity, Image, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import SafeAreaWrapper from '../../components/SafeAreaWrapper';

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    router.replace('/(tabs)');
  };

  const handleGoogleLogin = () => {
    router.replace('/(tabs)');
  };

  const handleAppleLogin = () => {
    router.replace('/(tabs)');
  };

  const handleRegister = () => {
    router.push('/(auth)/register');
  };

  return (
    <SafeAreaWrapper className="bg-white">
      <ScrollView className="flex-1 px-8" showsVerticalScrollIndicator={false}>
        {/* Title */}
        <View className="mb-8 flex-1 justify-center items-center">
          <View className="w-72 h-72 justify-center items-center mb-4">
              <Image
                source={require('../../assets/images/logo.png')}
                className="w-full h-full"
                resizeMode="contain"
              />
            </View>
          <Text className="text-blue-300 text-4xl font-bold text-center mb-2">
            Hello Again!
          </Text>
          <Text className="text-blue-200 text-xl text-center">
            Welcome Back
          </Text>
        </View>

        {/* Email Input */}
        <View className="mb-4">
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="Enter your email"
            placeholderTextColor="#d1d5db"
            className="bg-gray-50 border border-gray-200 rounded-2xl px-6 py-4 text-base text-gray-800"
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        {/* Password Input */}
        <View className="mb-6 relative">
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="password"
            placeholderTextColor="#d1d5db"
            className="bg-gray-50 border border-gray-200 rounded-2xl px-6 py-4 text-base text-gray-800"
            secureTextEntry={!showPassword}
            autoCapitalize="none"
          />
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            className="absolute right-6 top-4"
          >
            <Text className="text-2xl">{showPassword ? '👁️' : '👁️‍🗨️'}</Text>
          </TouchableOpacity>
        </View>

        {/* Login Button */}
        <TouchableOpacity
          onPress={handleLogin}
          className="bg-blue-500 py-4 rounded-2xl mb-6"
        >
          <Text className="text-white text-center text-lg font-semibold tracking-wider">
            LOG IN
          </Text>
        </TouchableOpacity>

        {/* Divider */}
        <View className="flex-row items-center mb-6">
          <View className="flex-1 h-px bg-gray-300" />
          <Text className="mx-4 text-gray-400 text-sm">Or Continue With</Text>
          <View className="flex-1 h-px bg-gray-300" />
        </View>

        {/* Social Login Buttons */}
        <View className="flex-row gap-4 mb-8">
          {/* Google Button */}
          <TouchableOpacity
            onPress={handleGoogleLogin}
            className="flex-1 bg-white border border-gray-200 py-4 rounded-2xl flex-row justify-center items-center gap-2"
          >
            <Image
              source={require('../../assets/icons/icons8-google 2.png')}
              className="w-6 h-6"
              resizeMode="contain"
            />
            <Text className="text-gray-600 text-base font-medium">Google</Text>
          </TouchableOpacity>

          {/* Apple Button */}
          <TouchableOpacity
            onPress={handleAppleLogin}
            className="flex-1 bg-white border border-gray-200 py-4 rounded-2xl flex-row justify-center items-center gap-2"
          >
            <Image
              source={require('../../assets/icons/icons8-apple_logo 1.png')}
              className="w-6 h-6"
              resizeMode="contain"
            />
            <Text className="text-gray-600 text-base font-medium">Apple</Text>
          </TouchableOpacity>
        </View>

        {/* Register Link */}
        <View className="flex-row justify-center items-center mb-8">
          <Text className="text-gray-500 text-base">Not a member? </Text>
          <TouchableOpacity onPress={handleRegister}>
            <Text className="text-blue-500 text-base font-semibold">
              Register now
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaWrapper>
  );
}
