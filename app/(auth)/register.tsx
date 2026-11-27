import { View, Text, TextInput, TouchableOpacity, ScrollView, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import SafeAreaWrapper from '../../components/SafeAreaWrapper';

export default function Register() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSignUp = () => {
    router.replace('/(tabs)');
  };

  const handleLogin = () => {
    router.push('/(auth)/login');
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
          <Text className="text-blue-300 text-4xl font-bold text-center mb-3">
            Hello!
          </Text>
          <Text className="text-blue-200 text-base text-center leading-6">
            welcome to Mtodo app
          </Text>
          <Text className="text-blue-200 text-base text-center leading-6">
            sign up to get started.
          </Text>
        </View>

        {/* Name Input */}
        <View className="mb-4">
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="your name"
            placeholderTextColor="#d1d5db"
            className="bg-gray-50 border border-gray-200 rounded-2xl px-6 py-4 text-base text-gray-800"
            autoCapitalize="words"
          />
        </View>

        {/* Email Input */}
        <View className="mb-4">
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="Enter email"
            placeholderTextColor="#d1d5db"
            className="bg-gray-50 border border-gray-200 rounded-2xl px-6 py-4 text-base text-gray-800"
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        {/* Password Input */}
        <View className="mb-4 relative">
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

        {/* Terms and Conditions */}
        <View className="mb-6">
          <Text className="text-gray-400 text-sm text-center leading-5">
            by signing up you agree to our{' '}
            <Text className="text-blue-400 font-medium">terms & conditions</Text>
            {' '}of use and{'\n'}
            <Text className="text-blue-400 font-medium">privacy policy</Text>.
          </Text>
        </View>

        {/* Sign Up Button */}
        <TouchableOpacity
          onPress={handleSignUp}
          className="bg-blue-500 py-4 rounded-2xl mb-6"
        >
          <Text className="text-white text-center text-lg font-semibold tracking-wider">
            SIGN UP
          </Text>
        </TouchableOpacity>

        {/* Login Link */}
        <View className="flex-row justify-center items-center mb-8">
          <Text className="text-gray-400 text-base">Already have an account? </Text>
          <TouchableOpacity onPress={handleLogin}>
            <Text className="text-blue-500 text-base font-bold">
              LOG IN
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaWrapper>
  );
}
