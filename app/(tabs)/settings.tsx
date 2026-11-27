import { View, Text, TouchableOpacity, ScrollView, Switch, Modal } from 'react-native';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import SafeAreaWrapper from '../../components/SafeAreaWrapper';
import BottomNav from '../../components/BottomNav';
import { useTheme } from '../../context/ThemeContext';

export default function Settings() {
  const router = useRouter();
  const { darkMode, toggleDarkMode } = useTheme();
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('English');

  const languages = [
    'English',
    'Spanish',
    'French',
    'German',
    'Italian',
    'Portuguese',
    'Chinese',
    'Japanese',
    'Korean',
    'Arabic',
    'Hindi',
    'Russian',
  ];

  const handleLanguageSelect = (language: string) => {
    setSelectedLanguage(language);
    setShowLanguageModal(false);
  };

  const SettingItem = ({ icon, title, value, onPress, showArrow = true }: any) => (
    <TouchableOpacity
      onPress={onPress}
      className={`flex-row items-center justify-between py-4 px-4 rounded-xl mb-2 ${
        darkMode ? 'bg-gray-800' : 'bg-white'
      }`}
    >
      <View className="flex-row items-center gap-3 flex-1">
        <Text className="text-2xl">{icon}</Text>
        <Text className={`text-base ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          {title}
        </Text>
      </View>
      <View className="flex-row items-center gap-2">
        {value && (
          <Text className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            {value}
          </Text>
        )}
        {showArrow && (
          <Text className={`text-xl ${darkMode ? 'text-gray-400' : 'text-gray-400'}`}>
            ›
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );

  const ToggleItem = ({ icon, title, value, onValueChange }: any) => (
    <View
      className={`flex-row items-center justify-between py-4 px-4 rounded-xl mb-2 ${
        darkMode ? 'bg-gray-800' : 'bg-white'
      }`}
    >
      <View className="flex-row items-center gap-3">
        <Text className="text-2xl">{icon}</Text>
        <Text className={`text-base ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          {title}
        </Text>
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: '#d1d5db', true: '#06b6d4' }}
        thumbColor={value ? '#ffffff' : '#f3f4f6'}
      />
    </View>
  );

  return (
    <SafeAreaWrapper className={darkMode ? 'bg-gray-900' : 'bg-gray-100'}>
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View
          className={`flex-row justify-between items-center px-6 pt-4 pb-6 mb-4 ${
            darkMode ? 'bg-gray-800' : 'bg-white'
          }`}
        >
          <TouchableOpacity onPress={() => router.back()}>
            <Text className={darkMode ? 'text-white text-2xl' : 'text-gray-900 text-2xl'}>
              ←
            </Text>
          </TouchableOpacity>
          <Text className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Settings
          </Text>
          <View className="w-8" />
        </View>

        <View className="px-6">
          {/* General Section */}
          <Text
            className={`text-lg font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}
          >
            General
          </Text>

          <ToggleItem
            icon="🌙"
            title="Dark Mode"
            value={darkMode}
            onValueChange={toggleDarkMode}
          />

          <SettingItem
            icon="🌐"
            title="Language"
            value={selectedLanguage}
            onPress={() => setShowLanguageModal(true)}
          />

          <SettingItem icon="🔒" title="Lock" value="Off" onPress={() => {}} />

          <SettingItem icon="📅" title="Date Format" value="DD/MM/YYYY" onPress={() => {}} />

          {/* About Section */}
          <Text
            className={`text-lg font-semibold mt-6 mb-3 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}
          >
            About
          </Text>

          <SettingItem icon="💬" title="Feedback" onPress={() => {}} />

          <SettingItem icon="📤" title="Share App" onPress={() => {}} />

          <SettingItem icon="ℹ️" title="Version" value="1.0.0" showArrow={false} onPress={() => {}} />
        </View>

        <View className="h-24" />
      </ScrollView>

      {/* Language Selection Modal */}
      <Modal
        visible={showLanguageModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowLanguageModal(false)}
      >
        <View className="flex-1 justify-end bg-black/50">
          <View className={`rounded-t-3xl ${darkMode ? 'bg-gray-800' : 'bg-white'} max-h-96`}>
            {/* Modal Header */}
            <View className="flex-row justify-between items-center px-6 py-4 border-b border-gray-200">
              <Text className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Select Language
              </Text>
              <TouchableOpacity onPress={() => setShowLanguageModal(false)}>
                <Text className={`text-2xl ${darkMode ? 'text-white' : 'text-gray-900'}`}>×</Text>
              </TouchableOpacity>
            </View>

            {/* Language List */}
            <ScrollView className="px-6 py-4">
              {languages.map((language) => (
                <TouchableOpacity
                  key={language}
                  onPress={() => handleLanguageSelect(language)}
                  className={`py-4 border-b ${
                    darkMode ? 'border-gray-700' : 'border-gray-200'
                  }`}
                >
                  <View className="flex-row justify-between items-center">
                    <Text
                      className={`text-base ${
                        selectedLanguage === language
                          ? 'text-cyan-500 font-semibold'
                          : darkMode
                          ? 'text-white'
                          : 'text-gray-900'
                      }`}
                    >
                      {language}
                    </Text>
                    {selectedLanguage === language && (
                      <Text className="text-cyan-500 text-xl">✓</Text>
                    )}
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>

      <BottomNav />
    </SafeAreaWrapper>
  );
}
