import { View, Text, ScrollView, TouchableOpacity, Image, TextInput } from 'react-native';
import SafeAreaWrapper from '../../components/SafeAreaWrapper';
import { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { ArrowLeft, MoreVertical, Calendar, Clock, Check, Trash2, Pin } from 'lucide-react-native';

interface SubTask {
  id: number;
  title: string;
  assignee: string;
  progress: number;
}

export default function TaskDetail() {
  const { darkMode } = useTheme();
  const router = useRouter();
  const params = useLocalSearchParams();

  // Parse task data from params
  const taskData = params.task ? JSON.parse(params.task as string) : null;

  const [task, setTask] = useState({
    title: taskData?.title || 'team meeting',
    date: taskData?.startDate || 'Today',
    time: '20:00pm',
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.',
    category: taskData?.category || 'Design',
    priority: taskData?.priority || 'High',
    progress: taskData?.progress || 60
  });

  const [subTasks, setSubTasks] = useState<SubTask[]>([
    {
      id: 1,
      title: 'Landing Page',
      assignee: 'John Doe',
      progress: 60
    },
    {
      id: 2,
      title: 'About Page',
      assignee: 'Jane Smith',
      progress: 60
    },
    {
      id: 3,
      title: 'Create API',
      assignee: 'Mike Johnson',
      progress: 60
    },
    {
      id: 4,
      title: 'API Integration',
      assignee: 'Sarah Wilson',
      progress: 60
    }
  ]);

  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(task.title);

  const handleDone = () => {
    // Mark task as done
    router.back();
  };

  const handleDelete = () => {
    // Delete task
    router.back();
  };

  const handlePin = () => {
    // Pin task
    console.log('Task pinned');
  };

  const handleSaveTitle = () => {
    setTask({ ...task, title: editedTitle });
    setIsEditing(false);
  };

  return (
    <SafeAreaWrapper className={darkMode ? 'bg-gray-900' : 'bg-cyan-400'}>
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="flex-row justify-between items-center px-6 pt-4 pb-6">
          <TouchableOpacity onPress={() => router.back()}>
            <ArrowLeft size={28} color="white" />
          </TouchableOpacity>
          <Text className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-white'}`}>Task Detail</Text>
          <TouchableOpacity>
            <MoreVertical size={28} color="white" />
          </TouchableOpacity>
        </View>

        {/* Task Title */}
        <View className="px-6 mb-6">
          <View className="flex-row items-center justify-between mb-3">
            {isEditing ? (
              <View className="flex-1 flex-row items-center gap-2">
                <TextInput
                  value={editedTitle}
                  onChangeText={setEditedTitle}
                  className={`flex-1 text-3xl font-bold ${darkMode ? 'text-white' : 'text-white'}`}
                  autoFocus
                />
                <TouchableOpacity onPress={handleSaveTitle}>
                  <Check size={24} color="white" />
                </TouchableOpacity>
              </View>
            ) : (
              <>
                <Text className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-white'}`}>
                  {task.title}
                </Text>
                <TouchableOpacity onPress={() => setIsEditing(true)}>
                  <Text className="text-white text-2xl">✏️</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
          
          <View className="flex-row items-center gap-4">
            <View className="flex-row items-center gap-2">
              <Calendar size={16} color="white" />
              <Text className={`text-base ${darkMode ? 'text-white' : 'text-white'}`}>{task.date}</Text>
            </View>
            <View className="flex-row items-center gap-2">
              <Clock size={16} color="white" />
              <Text className={`text-base ${darkMode ? 'text-white' : 'text-white'}`}>{task.time}</Text>
            </View>
          </View>
        </View>

        {/* Divider */}
        <View className="mx-6 mb-6 h-px bg-white/30" />

        {/* Description */}
        <View className="px-6 mb-6">
          <Text className={`text-base leading-6 ${darkMode ? 'text-white' : 'text-white'}`}>
            {task.description}
          </Text>
        </View>

        {/* Progress Section */}
        <View className="px-6 mb-6">
          <Text className={`text-xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-white'}`}>
            Progress
          </Text>

          {subTasks.map((subTask) => (
            <View key={subTask.id} className="flex-row items-center mb-4">
              {/* Avatar */}
              <View className={`w-12 h-12 rounded-full mr-3 ${darkMode ? 'bg-gray-600' : 'bg-white/30'}`}>
                <View className="w-full h-full rounded-full bg-gray-400" />
              </View>

              {/* Task Info */}
              <View className="flex-1">
                <Text className={`text-base font-semibold mb-1 ${darkMode ? 'text-white' : 'text-white'}`}>
                  {subTask.title}
                </Text>
                <View className="flex-row items-center gap-2">
                  {/* Progress Bar */}
                  <View className={`flex-1 h-2 rounded-full ${darkMode ? 'bg-gray-700' : 'bg-white/30'}`}>
                    <View 
                      className="h-2 rounded-full bg-cyan-300" 
                      style={{ width: `${subTask.progress}%` }} 
                    />
                  </View>
                  <Text className={`text-sm ${darkMode ? 'text-white' : 'text-white'}`}>
                    {subTask.progress}%
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Action Buttons */}
        <View className="flex-row gap-4 px-6 mb-24">
          <TouchableOpacity
            onPress={handleDone}
            className={`flex-1 rounded-2xl p-6 items-center ${darkMode ? 'bg-green-600' : 'bg-cyan-300'}`}
          >
            <Check size={32} color="white" />
            <Text className={`text-base font-semibold mt-2 ${darkMode ? 'text-white' : 'text-white'}`}>
              Done
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleDelete}
            className={`flex-1 rounded-2xl p-6 items-center ${darkMode ? 'bg-red-600' : 'bg-cyan-300'}`}
          >
            <Trash2 size={32} color="white" />
            <Text className={`text-base font-semibold mt-2 ${darkMode ? 'text-white' : 'text-white'}`}>
              Delete
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handlePin}
            className={`flex-1 rounded-2xl p-6 items-center ${darkMode ? 'bg-yellow-600' : 'bg-cyan-300'}`}
          >
            <Pin size={32} color="white" />
            <Text className={`text-base font-semibold mt-2 ${darkMode ? 'text-white' : 'text-white'}`}>
              Pin
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaWrapper>
  );
}
