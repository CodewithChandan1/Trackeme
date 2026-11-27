import { View, Text, ScrollView, TouchableOpacity, Image, Modal } from 'react-native';
import SafeAreaWrapper from '../../components/SafeAreaWrapper';
import { useState, useMemo } from 'react';
import { useRouter } from 'expo-router';
import { useTheme } from '../../context/ThemeContext';
import { Calendar } from 'react-native-calendars';
import { 
  useSharedValue,
  withSpring,
  withTiming
} from 'react-native-reanimated';
import { 
  Bell, 
  MoreVertical, 
  CalendarDays, 
  Target, 
  User, 
  Plus, 
  X,
  ClipboardList,
  FileText,
  Clock,
  HomeIcon,
  Calendar as CalendarIcon,
  MapPin,
  Check,
  Hourglass,
  CheckCircle2
} from 'lucide-react-native';

type TaskStatus = 'inProgress' | 'toDo' | 'completed';

interface Task {
  id: number;
  category: string;
  title: string;
  progress: number;
  startDate: string;
  endDate: string;
  priority: string;
  avatars: number;
  status: TaskStatus;
}

export default function Home() {
  const router = useRouter();
  const { darkMode } = useTheme();
  const [showMenu, setShowMenu] = useState(false);
  const [selected, setSelected] = useState(new Date().toISOString().split('T')[0]);
  const [activeTab, setActiveTab] = useState<TaskStatus>('inProgress');
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const scale = useSharedValue(0);
  const opacity = useSharedValue(0);

  // Sample task data with status
  const [allTasks, setAllTasks] = useState<Task[]>([
    {
      id: 1,
      category: 'Design',
      title: 'The Logo Process',
      progress: 80,
      startDate: '12 Jan, 2023',
      endDate: '30 Mar 2023',
      priority: 'High',
      avatars: 3,
      status: 'inProgress'
    },
    {
      id: 2,
      category: 'Development',
      title: 'Mobile App UI',
      progress: 65,
      startDate: '15 Jan, 2023',
      endDate: '25 Mar 2023',
      priority: 'Medium',
      avatars: 2,
      status: 'inProgress'
    },
    {
      id: 3,
      category: 'Marketing',
      title: 'Social Media Campaign',
      progress: 45,
      startDate: '10 Jan, 2023',
      endDate: '20 Mar 2023',
      priority: 'High',
      avatars: 4,
      status: 'inProgress'
    },
    {
      id: 4,
      category: 'Design',
      title: 'Website Redesign',
      progress: 0,
      startDate: '20 Feb, 2023',
      endDate: '15 Apr 2023',
      priority: 'Low',
      avatars: 2,
      status: 'toDo'
    },
    {
      id: 5,
      category: 'Development',
      title: 'API Integration',
      progress: 0,
      startDate: '25 Feb, 2023',
      endDate: '10 Apr 2023',
      priority: 'Medium',
      avatars: 3,
      status: 'toDo'
    },
    {
      id: 6,
      category: 'Design',
      title: 'Brand Guidelines',
      progress: 100,
      startDate: '01 Jan, 2023',
      endDate: '05 Feb 2023',
      priority: 'High',
      avatars: 2,
      status: 'completed'
    },
    {
      id: 7,
      category: 'Development',
      title: 'Database Setup',
      progress: 100,
      startDate: '05 Jan, 2023',
      endDate: '10 Feb 2023',
      priority: 'High',
      avatars: 3,
      status: 'completed'
    }
  ]);

  // Get current tasks based on active tab
  const currentTasks = useMemo(() => {
    return allTasks.filter(task => task.status === activeTab);
  }, [allTasks, activeTab]);

  // Handle status change
  const handleStatusChange = (newStatus: TaskStatus) => {
    if (selectedTask) {
      setAllTasks(prevTasks =>
        prevTasks.map(task =>
          task.id === selectedTask.id
            ? { ...task, status: newStatus, progress: newStatus === 'completed' ? 100 : task.progress }
            : task
        )
      );
      setShowStatusModal(false);
      setSelectedTask(null);
    }
  };

  // Open status modal
  const openStatusModal = (task: Task) => {
    setSelectedTask(task);
    setShowStatusModal(true);
  };

  // Generate week dates based on selected date
  const weekDates = useMemo(() => {
    const selectedDate = new Date(selected);
    const dayOfWeek = selectedDate.getDay();
    // Adjust to Monday start (0 = Sunday, 1 = Monday, etc.)
    const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    
    const monday = new Date(selectedDate);
    monday.setDate(selectedDate.getDate() + mondayOffset);
    
    const week = [];
    const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(monday);
      date.setDate(monday.getDate() + i);
      week.push({
        day: dayNames[i],
        date: date.getDate().toString().padStart(2, '0'),
        fullDate: date.toISOString().split('T')[0]
      });
    }
    
    return week;
  }, [selected]);

  const toggleMenu = () => {
    if (showMenu) {
      scale.value = withSpring(0);
      opacity.value = withTiming(0, { duration: 200 });
      setTimeout(() => setShowMenu(false), 200);
    } else {
      setShowMenu(true);
      scale.value = withSpring(1);
      opacity.value = withTiming(1, { duration: 200 });
    }
  };
  return (
    <SafeAreaWrapper className={darkMode ? 'bg-gray-900' : 'bg-cyan-400'}>
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="flex-row justify-between items-center px-6 pt-4 pb-6">
          <View className="flex-row items-center gap-3">
            <View className={`w-12 h-12 rounded-full overflow-hidden ${darkMode ? 'bg-gray-700' : 'bg-white'}`}>
              <Image
                source={require('../../assets/images/Avatar.png')}
                className="w-full h-full"
                resizeMode="cover"
              />
            </View>
            <View>
              <Text className={`text-base font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Welcome back!</Text>
              <Text className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Chandan</Text>
            </View>
          </View>
          <View className="flex-row gap-3">
            <TouchableOpacity className={`w-10 h-10 rounded-lg justify-center items-center ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <Bell size={20} color={darkMode ? 'white' : '#111827'} />
            </TouchableOpacity>
            <TouchableOpacity className={`w-10 h-10 rounded-lg justify-center items-center ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <MoreVertical size={20} color={darkMode ? 'white' : '#111827'} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Shopping List Card */}
        <View className={`mx-6 mb-6 rounded-3xl p-5 shadow-sm ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <View className="flex-row justify-between items-center">
            <View>
              <View className={`w-12 h-12 rounded-2xl justify-center items-center mb-3 ${darkMode ? 'bg-gray-700' : 'bg-cyan-100'}`}>
                <ClipboardList size={24} color={darkMode ? '#06b6d4' : '#0891b2'} />
              </View>
              <Text className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Shopping list</Text>
              <Text className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>25 items</Text>
            </View>
            <View className="items-center">
              <View className={`w-20 h-20 border-8 rounded-full justify-center items-center ${darkMode ? 'border-cyan-400' : 'border-cyan-500'}`}>
                <Text className={`text-xl font-bold ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`}>56%</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Calendar */}
        <View className={`mx-6 mb-6 rounded-3xl p-5 shadow-sm ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <Calendar
            onDayPress={day => {
              setSelected(day.dateString);
              console.log('selected day', day);
            }}
            markedDates={{
              [selected]: {
                selected: true,
                selectedColor: '#06b6d4'
              }
            }}
            enableSwipeMonths={true}
            theme={{
              backgroundColor: darkMode ? '#1f2937' : '#ffffff',
              calendarBackground: darkMode ? '#1f2937' : '#ffffff',
              textSectionTitleColor: darkMode ? '#9ca3af' : '#6b7280',
              selectedDayBackgroundColor: '#06b6d4',
              selectedDayTextColor: '#ffffff',
              todayTextColor: '#06b6d4',
              dayTextColor: darkMode ? '#e5e7eb' : '#111827',
              textDisabledColor: darkMode ? '#4b5563' : '#d1d5db',
              monthTextColor: darkMode ? '#ffffff' : '#111827',
              textMonthFontWeight: 'bold',
              arrowColor: '#06b6d4',
              textDayFontSize: 14,
              textMonthFontSize: 16,
              textDayHeaderFontSize: 12,
            }}
          />
        </View>

        {/* Project Cards */}
        <View className="flex-row gap-4 px-6 mb-6">
          <View className={`flex-1 rounded-2xl p-4 shadow-sm ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <View className={`w-10 h-10 rounded-xl justify-center items-center mb-2 ${darkMode ? 'bg-gray-700' : 'bg-cyan-100'}`}>
              <FileText size={20} color={darkMode ? '#06b6d4' : '#0891b2'} />
            </View>
            <Text className={`text-base font-semibold mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Project</Text>
            <Text className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>5</Text>
          </View>
          <View className={`flex-1 rounded-2xl p-4 shadow-sm ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <View className={`w-10 h-10 rounded-xl justify-center items-center mb-2 ${darkMode ? 'bg-gray-700' : 'bg-cyan-100'}`}>
              <FileText size={20} color={darkMode ? '#06b6d4' : '#0891b2'} />
            </View>
            <Text className={`text-base font-semibold mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Project</Text>
            <Text className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>5</Text>
          </View>
        </View>

        <View className="flex-row gap-4 px-6 mb-6">
          <View className={`flex-1 rounded-2xl p-4 shadow-sm ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <View className={`w-10 h-10 rounded-xl justify-center items-center mb-2 ${darkMode ? 'bg-gray-700' : 'bg-cyan-100'}`}>
              <Clock size={20} color={darkMode ? '#06b6d4' : '#0891b2'} />
            </View>
            <Text className={`text-base font-semibold mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>bioLect</Text>
            <Text className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>9</Text>
          </View>
          <View className={`flex-1 rounded-2xl p-4 shadow-sm ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <View className={`w-10 h-10 rounded-xl justify-center items-center mb-2 ${darkMode ? 'bg-gray-700' : 'bg-cyan-100'}`}>
              <Clock size={20} color={darkMode ? '#06b6d4' : '#0891b2'} />
            </View>
            <Text className={`text-base font-semibold mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>bioLect</Text>
            <Text className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>9</Text>
          </View>
        </View>

        {/* Your Task Section */}
        <View className="px-6 mb-6">
          <Text className={`text-lg font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Your Task</Text>
          
          {/* Task Status Tabs */}
          <View className="flex-row gap-3 mb-4">
            <TouchableOpacity 
              onPress={() => setActiveTab('inProgress')}
              className={`px-4 py-2 rounded-full ${activeTab === 'inProgress' ? 'bg-cyan-500' : darkMode ? 'bg-gray-800' : 'bg-white'}`}
            >
              <Text className={`font-medium ${activeTab === 'inProgress' ? 'text-white' : darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                In Progress
              </Text>
            </TouchableOpacity>
            <TouchableOpacity 
              onPress={() => setActiveTab('toDo')}
              className={`px-4 py-2 rounded-full ${activeTab === 'toDo' ? 'bg-cyan-500' : darkMode ? 'bg-gray-800' : 'bg-white'}`}
            >
              <Text className={`font-medium ${activeTab === 'toDo' ? 'text-white' : darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                To Do
              </Text>
            </TouchableOpacity>
            <TouchableOpacity 
              onPress={() => setActiveTab('completed')}
              className={`px-4 py-2 rounded-full ${activeTab === 'completed' ? 'bg-cyan-500' : darkMode ? 'bg-gray-800' : 'bg-white'}`}
            >
              <Text className={`font-medium ${activeTab === 'completed' ? 'text-white' : darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                Completed
              </Text>
            </TouchableOpacity>
          </View>

          {/* Date Tabs */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-4">
            <View className="flex-row gap-3">
              {weekDates.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => setSelected(item.fullDate)}
                  className={`w-16 py-3 rounded-2xl items-center ${
                    item.fullDate === selected ? 'bg-cyan-500' : darkMode ? 'bg-gray-800' : 'bg-white'
                  }`}
                >
                  <Text className={`text-xs mb-1 ${item.fullDate === selected ? 'text-white' : darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    {item.day}
                  </Text>
                  <Text className={`text-lg font-bold ${item.fullDate === selected ? 'text-white' : darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {item.date}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>

          {/* Task Cards */}
          {currentTasks.map((task) => (
            <TouchableOpacity
              key={task.id}
              onPress={() => router.push({
                pathname: '/(tabs)/task-detail',
                params: { task: JSON.stringify(task) }
              })}
              className={`rounded-2xl p-4 mb-3 shadow-sm ${darkMode ? 'bg-gray-800' : 'bg-white'}`}
            >
              <View className="flex-row justify-between items-start mb-3">
                <View className="flex-1">
                  <Text className={`text-xs mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{task.category}</Text>
                  <Text className={`text-base font-bold mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{task.title}</Text>
                  <Text className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Progress</Text>
                </View>
                <TouchableOpacity onPress={(e) => {
                  e.stopPropagation();
                  openStatusModal(task);
                }}>
                  <MoreVertical size={20} color="#9ca3af" />
                </TouchableOpacity>
              </View>

              {/* Progress Bar */}
              <View className={`h-2 rounded-full mb-3 ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                <View className="bg-cyan-500 h-2 rounded-full" style={{ width: `${task.progress}%` }} />
              </View>
              <Text className={`text-xs mb-3 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{task.progress}%</Text>

              {/* Footer */}
              <View className="flex-row justify-between items-center">
                <View className="flex-row items-center gap-2">
                  <CalendarIcon size={12} color={darkMode ? '#9ca3af' : '#6b7280'} />
                  <Text className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{task.startDate}</Text>
                  <MapPin size={12} color={darkMode ? '#9ca3af' : '#6b7280'} />
                  <Text className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{task.endDate}</Text>
                </View>
                <View className="flex-row">
                  {[...Array(task.avatars)].map((_, idx) => (
                    <View
                      key={idx}
                      className={`w-6 h-6 rounded-full border-2 ${darkMode ? 'bg-gray-600 border-gray-800' : 'bg-gray-300 border-white'}`}
                      style={{ marginLeft: idx > 0 ? -8 : 0 }}
                    />
                  ))}
                  <TouchableOpacity className="w-6 h-6 bg-cyan-500 rounded-full justify-center items-center ml-1">
                    <Text className="text-white text-xs">+</Text>
                  </TouchableOpacity>
                </View>
                <TouchableOpacity className={`px-4 py-1 rounded-full ${
                  task.priority === 'High' ? (darkMode ? 'bg-red-900' : 'bg-red-100') :
                  task.priority === 'Medium' ? (darkMode ? 'bg-yellow-900' : 'bg-yellow-100') :
                  (darkMode ? 'bg-green-900' : 'bg-green-100')
                }`}>
                  <Text className={`text-xs font-medium ${
                    task.priority === 'High' ? (darkMode ? 'text-red-300' : 'text-red-700') :
                    task.priority === 'Medium' ? (darkMode ? 'text-yellow-300' : 'text-yellow-700') :
                    (darkMode ? 'text-green-300' : 'text-green-700')
                  }`}>
                    {task.priority}
                  </Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View className="h-24" />
      </ScrollView>

      {/* Bottom Navigation */}
      <View className={`absolute bottom-0 left-0 right-0 border-t ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
        <View className="flex-row justify-around items-center py-3 px-6">
          <TouchableOpacity className="items-center">
            <HomeIcon size={24} color="#06b6d4" />
            <Text className="text-cyan-500 text-xs font-medium mt-1">Index</Text>
          </TouchableOpacity>
          <TouchableOpacity className="items-center" onPress={() => router.push('/(tabs)/calendar')}>
            <CalendarDays size={24} color="#9ca3af" />
            <Text className="text-gray-400 text-xs mt-1">Calendar</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            onPress={toggleMenu}
            className="w-14 h-14 bg-cyan-500 rounded-full justify-center items-center -mt-8 shadow-lg"
          >
            {showMenu ? <X size={28} color="white" /> : <Plus size={28} color="white" />}
          </TouchableOpacity>
          <TouchableOpacity className="items-center">
            <Target size={24} color="#9ca3af" />
            <Text className="text-gray-400 text-xs mt-1">Focuse</Text>
          </TouchableOpacity>
          <TouchableOpacity className="items-center" onPress={() => router.push('/(tabs)/profile')}>
            <User size={24} color="#9ca3af" />
            <Text className="text-gray-400 text-xs mt-1">Profile</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Floating Action Menu */}
      {showMenu && (
        <>
          {/* Overlay */}
          <TouchableOpacity 
            activeOpacity={1}
            onPress={toggleMenu}
            className="absolute inset-0 bg-cyan-500/90"
          >
            {/* Top - Schedule */}
            <View className="absolute top-1/4 left-1/2 -ml-12 items-center">
              <View className="w-16 h-16 bg-white rounded-2xl justify-center items-center shadow-lg mb-2">
                <Text className="text-3xl">📅</Text>
              </View>
              <Text className="text-white text-sm font-medium">Schedule</Text>
            </View>

            {/* Center Top - Add Task */}
            <View className="absolute top-1/3 left-1/2 -ml-12 items-center">
              <Text className="text-white text-lg font-medium mb-2">Add task</Text>
            </View>

            {/* Left - Notes */}
            <View className="absolute top-1/2 left-1/4 -ml-8 -mt-8 items-center">
              <View className="w-16 h-16 bg-white rounded-2xl justify-center items-center shadow-lg mb-2">
                <Text className="text-3xl">📝</Text>
              </View>
              <Text className="text-white text-sm font-medium">Notes</Text>
            </View>

            {/* Right - Schedule (duplicate for symmetry) */}
            <View className="absolute top-1/2 right-1/4 -mr-8 -mt-8 items-center">
              <View className="w-16 h-16 bg-white rounded-2xl justify-center items-center shadow-lg mb-2">
                <Text className="text-3xl">📅</Text>
              </View>
              <Text className="text-white text-sm font-medium">Schedule</Text>
            </View>

            {/* Bottom Left - Tasks */}
            <View className="absolute bottom-1/3 left-1/3 -ml-8 items-center">
              <View className="w-16 h-16 bg-white rounded-2xl justify-center items-center shadow-lg mb-2">
                <Text className="text-3xl">�</Text>
              </View>
              <Text className="text-white text-sm font-medium">Tasks</Text>
            </View>

            {/* Bottom Right - Focus */}
            <View className="absolute bottom-1/3 right-1/3 -mr-8 items-center">
              <View className="w-16 h-16 bg-white rounded-2xl justify-center items-center shadow-lg mb-2">
                <Text className="text-3xl">⏰</Text>
              </View>
              <Text className="text-white text-sm font-medium">Focuse</Text>
            </View>

            {/* Center Button (Cross) */}
            <View className="absolute top-1/2 left-1/2 -ml-16 -mt-16">
              <TouchableOpacity 
                onPress={toggleMenu}
                className="w-32 h-32 bg-white rounded-full justify-center items-center shadow-lg"
              >
                <Text className="text-cyan-500 text-6xl font-light">×</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </>
      )}

      {/* Status Change Modal */}
      <Modal
        visible={showStatusModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowStatusModal(false)}
      >
        <TouchableOpacity 
          activeOpacity={1}
          onPress={() => setShowStatusModal(false)}
          className="flex-1 justify-end bg-black/50"
        >
          <TouchableOpacity activeOpacity={1} className={`rounded-t-3xl p-6 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <View className="w-12 h-1 bg-gray-300 rounded-full self-center mb-6" />
            
            <Text className={`text-lg font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Change Status
            </Text>
            
            {selectedTask && (
              <View className="mb-4">
                <Text className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {selectedTask.title}
                </Text>
              </View>
            )}

            {/* Status Options */}
            <View className="gap-3">
              <TouchableOpacity
                onPress={() => handleStatusChange('toDo')}
                className={`p-4 rounded-2xl flex-row items-center justify-between ${
                  selectedTask?.status === 'toDo' ? 'bg-cyan-500' : darkMode ? 'bg-gray-700' : 'bg-gray-100'
                }`}
              >
                <View className="flex-row items-center gap-3">
                  <ClipboardList size={24} color={selectedTask?.status === 'toDo' ? 'white' : darkMode ? 'white' : '#111827'} />
                  <Text className={`font-semibold ${
                    selectedTask?.status === 'toDo' ? 'text-white' : darkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    To Do
                  </Text>
                </View>
                {selectedTask?.status === 'toDo' && <Check size={20} color="white" />}
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => handleStatusChange('inProgress')}
                className={`p-4 rounded-2xl flex-row items-center justify-between ${
                  selectedTask?.status === 'inProgress' ? 'bg-cyan-500' : darkMode ? 'bg-gray-700' : 'bg-gray-100'
                }`}
              >
                <View className="flex-row items-center gap-3">
                  <Hourglass size={24} color={selectedTask?.status === 'inProgress' ? 'white' : darkMode ? 'white' : '#111827'} />
                  <Text className={`font-semibold ${
                    selectedTask?.status === 'inProgress' ? 'text-white' : darkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    In Progress
                  </Text>
                </View>
                {selectedTask?.status === 'inProgress' && <Check size={20} color="white" />}
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => handleStatusChange('completed')}
                className={`p-4 rounded-2xl flex-row items-center justify-between ${
                  selectedTask?.status === 'completed' ? 'bg-cyan-500' : darkMode ? 'bg-gray-700' : 'bg-gray-100'
                }`}
              >
                <View className="flex-row items-center gap-3">
                  <CheckCircle2 size={24} color={selectedTask?.status === 'completed' ? 'white' : darkMode ? 'white' : '#111827'} />
                  <Text className={`font-semibold ${
                    selectedTask?.status === 'completed' ? 'text-white' : darkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    Completed
                  </Text>
                </View>
                {selectedTask?.status === 'completed' && <Check size={20} color="white" />}
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              onPress={() => setShowStatusModal(false)}
              className="mt-6 p-4 rounded-2xl bg-gray-200"
            >
              <Text className="text-center font-semibold text-gray-900">Cancel</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </SafeAreaWrapper>
  );
}
