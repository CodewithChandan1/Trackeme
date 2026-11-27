import { View, Text, TouchableOpacity, ScrollView, Image } from 'react-native';
import { useRouter } from 'expo-router';
import SafeAreaWrapper from '../../components/SafeAreaWrapper';
import BottomNav from '../../components/BottomNav';
import { useTheme } from '../../context/ThemeContext';

export default function Profile() {
  const router = useRouter();
  const { darkMode } = useTheme();

  const MenuItem = ({ icon, title, onPress, isLogout = false }: any) => (
    <TouchableOpacity
      onPress={onPress}
      className={`flex-row items-center justify-between py-4 px-4 rounded-xl mb-2 ${
        darkMode ? 'bg-gray-800' : 'bg-white'
      }`}
    >
      <View className="flex-row items-center gap-3">
        <Text className="text-2xl">{icon}</Text>
        <Text className={`text-base ${isLogout ? 'text-red-500' : darkMode ? 'text-white' : 'text-gray-900'}`}>
          {title}
        </Text>
      </View>
      {!isLogout && <Text className="text-gray-400 text-xl">›</Text>}
    </TouchableOpacity>
  );

  return (
    <SafeAreaWrapper className={darkMode ? 'bg-gray-900' : 'bg-gray-100'}>
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className={`flex-row justify-between items-center px-6 pt-4 pb-6 mb-4 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <TouchableOpacity onPress={() => router.back()}>
            <Text className={`text-2xl ${darkMode ? 'text-white' : 'text-gray-900'}`}>←</Text>
          </TouchableOpacity>
          <Text className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Profile</Text>
          <TouchableOpacity>
            <Text className={`text-2xl ${darkMode ? 'text-white' : 'text-gray-900'}`}>☰</Text>
          </TouchableOpacity>
        </View>

        {/* Profile Section */}
        <View className={`items-center py-8 mb-4 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          {/* Profile Image */}
          <View className="w-32 h-32 rounded-full overflow-hidden mb-4 border-4 border-cyan-400">
            <Image
              source={require('../../assets/images/icon.png')}
              className="w-full h-full"
              resizeMode="cover"
            />
          </View>
          
          {/* Name */}
          <Text className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Martha Hays</Text>

          {/* Stats */}
          <View className="flex-row gap-4 px-6 w-full">
            <View className={`flex-1 rounded-2xl py-4 items-center border ${darkMode ? 'bg-gray-700 border-cyan-500' : 'bg-cyan-50 border-cyan-200'}`}>
              <Text className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>10 Task left</Text>
            </View>
            <View className={`flex-1 rounded-2xl py-4 items-center border ${darkMode ? 'bg-gray-700 border-cyan-500' : 'bg-cyan-50 border-cyan-200'}`}>
              <Text className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>5 Task done</Text>
            </View>
          </View>
        </View>

        {/* Menu Items */}
        <View className="px-6">
          {/* Settings Section */}
          <Text className={`text-lg font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Settings</Text>
          <MenuItem icon="⚙️" title="App Settings" onPress={() => router.push('/(tabs)/settings')} />

          {/* Account Section */}
          <Text className={`text-lg font-semibold mt-4 mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Account</Text>
          <MenuItem icon="👤" title="Change account name" onPress={() => {}} />
          <MenuItem icon="🔑" title="Change account password" onPress={() => {}} />
          <MenuItem icon="📷" title="Change account Image" onPress={() => {}} />

          {/* Uptodo Section */}
          <Text className={`text-lg font-semibold mt-4 mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Uptodo</Text>
          <MenuItem icon="ℹ️" title="About US" onPress={() => {}} />
          <MenuItem icon="❓" title="FAQ" onPress={() => {}} />
          <MenuItem icon="💬" title="Help & Feedback" onPress={() => {}} />
          <MenuItem icon="👍" title="Support US" onPress={() => {}} />

          {/* Logout */}
          <View className="mt-4">
            <MenuItem 
              icon="🚪" 
              title="Log out" 
              isLogout={true}
              onPress={() => router.replace('/(auth)/auth')} 
            />
          </View>
        </View>

        <View className="h-24" />
      </ScrollView>

      <BottomNav />
    </SafeAreaWrapper>
  );
}
