import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter, usePathname } from 'expo-router';
import { useTheme } from '../context/ThemeContext';

export default function BottomNav() {
  const router = useRouter();
  const pathname = usePathname();
  const { darkMode } = useTheme();

  return (
    <View className={`absolute bottom-0 left-0 right-0 border-t ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
      <View className="flex-row justify-around items-center py-3 px-6">
        <TouchableOpacity 
          className="items-center" 
          onPress={() => router.push('/(tabs)')}
        >
          <Text className={`text-2xl mb-1 ${pathname === '/(tabs)' ? 'text-cyan-500' : 'text-gray-400'}`}>
            🏠
          </Text>
          <Text className={`text-xs ${pathname === '/(tabs)' ? 'text-cyan-500 font-medium' : 'text-gray-400'}`}>
            Index
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity className="items-center">
          <Text className="text-gray-400 text-2xl mb-1">📅</Text>
          <Text className="text-gray-400 text-xs">Calendar</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          onPress={() => router.push('/(tabs)/create-task')}
          className="w-20 h-20 bg-cyan-500 rounded-full justify-center items-center -mt-10 shadow-xl"
        >
          <Text className="text-white text-4xl font-light">+</Text>
        </TouchableOpacity>
        
        <TouchableOpacity className="items-center">
          <Text className="text-gray-400 text-2xl mb-1">⏰</Text>
          <Text className="text-gray-400 text-xs">Focuse</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          className="items-center"
          onPress={() => router.push('/(tabs)/profile')}
        >
          <Text className={`text-2xl mb-1 ${pathname === '/(tabs)/profile' ? 'text-cyan-500' : 'text-gray-400'}`}>
            👤
          </Text>
          <Text className={`text-xs ${pathname === '/(tabs)/profile' ? 'text-cyan-500 font-medium' : 'text-gray-400'}`}>
            Profile
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
