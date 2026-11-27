import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import SafeAreaWrapper from '../../components/SafeAreaWrapper';
import BottomNav from '../../components/BottomNav';
import { useTheme } from '../../context/ThemeContext';

export default function CreateTask() {
  const router = useRouter();
  const { darkMode } = useTheme();
  const [taskName, setTaskName] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Education');
  const [date, setDate] = useState('09 November, Wednesday');
  const [startTime, setStartTime] = useState('09:00 AM');
  const [endTime, setEndTime] = useState('05:00 PM');
  const [priority, setPriority] = useState('Low');
  const [description, setDescription] = useState('');

  const categories = ['Education', 'Work', 'Groceries'];
  const priorities = ['Low', 'Medium', 'High'];

  const handleCreateTask = () => {
    // Handle task creation
    router.back();
  };

  return (
    <SafeAreaWrapper className={darkMode ? 'bg-gray-900' : 'bg-gray-100'}>
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className={`flex-row justify-between items-center px-6 pt-4 pb-6 mb-4 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <TouchableOpacity onPress={() => router.back()}>
            <Text className={`text-2xl ${darkMode ? 'text-white' : 'text-gray-900'}`}>←</Text>
          </TouchableOpacity>
          <Text className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Create a new task</Text>
          <TouchableOpacity>
            <Text className={`text-2xl ${darkMode ? 'text-white' : 'text-gray-900'}`}>☰</Text>
          </TouchableOpacity>
        </View>

        <View className="px-6">
          {/* Task Name */}
          <View className="mb-4">
            <Text className={`text-base font-medium mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Task Name</Text>
            <TextInput
              value={taskName}
              onChangeText={setTaskName}
              placeholder="Call Ameer"
              placeholderTextColor="#9ca3af"
              className={`rounded-xl px-5 py-4 text-base ${darkMode ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300 text-gray-900'} border`}
            />
          </View>

          {/* Category */}
          <View className="mb-4">
            <Text className={`text-base font-medium mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Category</Text>
            <View className="flex-row gap-3">
              {categories.map((cat) => (
                <TouchableOpacity
                  key={cat}
                  onPress={() => setSelectedCategory(cat)}
                  className={`px-6 py-3 rounded-xl ${
                    selectedCategory === cat ? 'bg-cyan-500' : darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'
                  } border`}
                >
                  <Text className={`font-medium ${selectedCategory === cat ? 'text-white' : darkMode ? 'text-gray-300' : 'text-gray-900'}`}>
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Date & Time */}
          <View className="mb-4">
            <Text className={`text-base font-medium mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Date & Time</Text>
            <TouchableOpacity className={`rounded-xl px-5 py-4 flex-row justify-between items-center ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'} border`}>
              <Text className={`text-base ${darkMode ? 'text-white' : 'text-gray-900'}`}>{date}</Text>
              <Text className="text-gray-400 text-xl">📅</Text>
            </TouchableOpacity>
          </View>

          {/* Start & End Time */}
          <View className="flex-row gap-4 mb-4">
            <View className="flex-1">
              <Text className={`text-base font-medium mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Start time</Text>
              <TouchableOpacity className={`rounded-xl px-5 py-4 flex-row justify-between items-center ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'} border`}>
                <Text className={`text-base ${darkMode ? 'text-white' : 'text-gray-900'}`}>{startTime}</Text>
                <Text className="text-gray-400 text-xl">🕐</Text>
              </TouchableOpacity>
            </View>
            <View className="flex-1">
              <Text className={`text-base font-medium mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>End time</Text>
              <TouchableOpacity className={`rounded-xl px-5 py-4 flex-row justify-between items-center ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'} border`}>
                <Text className={`text-base ${darkMode ? 'text-white' : 'text-gray-900'}`}>{endTime}</Text>
                <Text className="text-gray-400 text-xl">🕐</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Priority */}
          <View className="mb-4">
            <Text className={`text-base font-medium mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Priority</Text>
            <View className="flex-row gap-3">
              {priorities.map((pri) => (
                <TouchableOpacity
                  key={pri}
                  onPress={() => setPriority(pri)}
                  className={`px-8 py-3 rounded-xl ${
                    priority === pri ? 'bg-cyan-500' : darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'
                  } border`}
                >
                  <Text className={`font-medium ${priority === pri ? 'text-white' : darkMode ? 'text-gray-300' : 'text-gray-900'}`}>
                    {pri}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Description */}
          <View className="mb-4">
            <Text className={`text-base font-medium mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Description</Text>
            <TextInput
              value={description}
              onChangeText={setDescription}
              placeholder="Research design path. Create prototypes and wireframes and send the files to the client by end of the day."
              placeholderTextColor="#9ca3af"
              multiline
              numberOfLines={4}
              textAlignVertical="top"
              className={`rounded-xl px-5 py-4 text-base min-h-32 ${darkMode ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300 text-gray-900'} border`}
            />
          </View>

          {/* Create Task Button */}
          <TouchableOpacity
            onPress={handleCreateTask}
            className="bg-cyan-500 py-4 rounded-xl mb-8"
          >
            <Text className="text-white text-center text-lg font-semibold">Create task</Text>
          </TouchableOpacity>
        </View>

        <View className="h-24" />
      </ScrollView>

      <BottomNav />
    </SafeAreaWrapper>
  );
}
