import { View, Text, ScrollView, TouchableOpacity, Linking } from 'react-native';
import SafeAreaWrapper from '../../components/SafeAreaWrapper';
import { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { 
  ArrowLeft, 
  MoreVertical, 
  Briefcase, 
  PartyPopper, 
  Bell, 
  Calendar, 
  Clock, 
  Users, 
  MapPin, 
  Link as LinkIcon, 
  Mail, 
  ClipboardList,
  Square,
  CheckSquare
} from 'lucide-react-native';

export default function EventDetail() {
  const { darkMode } = useTheme();
  const router = useRouter();
  const params = useLocalSearchParams();

  // Parse event data from params
  const eventData = params.event ? JSON.parse(params.event as string) : null;

  const [event] = useState({
    id: eventData?.id || 1,
    title: eventData?.title || 'Sales Discussion',
    type: eventData?.type || 'meeting',
    date: eventData?.date || '2024-01-21',
    startTime: eventData?.startTime || '09:30',
    endTime: eventData?.endTime || '10:30',
    description: eventData?.description || 'Description about the meeting what is going to happen in the boring meeting',
    venue: eventData?.venue || 'Hyundai Ofc, Boston',
    meetingLink: eventData?.meetingLink || 'https://meet.google.com/abc-defg-hij',
    isOnline: eventData?.isOnline || false,
    invitedMembers: eventData?.invitedMembers || [
      'john.doe@company.com',
      'jane.smith@company.com',
      'mike.johnson@company.com'
    ],
    taskList: eventData?.taskList || [
      { id: 1, title: 'Add/invite Mohammed Imran to meeting', completed: false },
      { id: 2, title: 'Book Fight ticket', completed: true },
      { id: 3, title: 'Create PPT for the meeting', completed: true }
    ]
  });

  const [tasks, setTasks] = useState(event.taskList);

  const toggleTask = (taskId: number) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'short' });
  };

  const getTypeIcon = () => {
    const iconProps = { size: 32, color: 'white' };
    switch (event.type) {
      case 'meeting':
        return <Briefcase {...iconProps} />;
      case 'event':
        return <PartyPopper {...iconProps} />;
      case 'reminder':
        return <Bell {...iconProps} />;
      default:
        return <Calendar {...iconProps} />;
    }
  };

  const openMeetingLink = () => {
    if (event.meetingLink) {
      Linking.openURL(event.meetingLink);
    }
  };

  return (
    <SafeAreaWrapper className={darkMode ? 'bg-gray-900' : 'bg-cyan-400'}>
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="flex-row justify-between items-center px-6 pt-4 pb-6">
          <TouchableOpacity onPress={() => router.back()}>
            <ArrowLeft size={28} color="white" />
          </TouchableOpacity>
          <TouchableOpacity>
            <MoreVertical size={28} color="white" />
          </TouchableOpacity>
        </View>

        {/* Type Icon */}
        <View className="px-6 mb-6">
          <View className={`w-16 h-16 rounded-2xl items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-white/30'}`}>
            {getTypeIcon()}
          </View>
        </View>

        {/* Title */}
        <View className="px-6 mb-4">
          <Text className="text-white text-3xl font-bold mb-2">
            {event.title}
          </Text>
          <Text className="text-white/80 text-base leading-6">
            {event.description}
          </Text>
        </View>

        {/* Date */}
        <View className="px-6 mb-4">
          <View className="flex-row items-center gap-3">
            <View className={`w-10 h-10 rounded-lg items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-white/30'}`}>
              <Calendar size={20} color="white" />
            </View>
            <Text className="text-white text-base">
              {formatDate(event.date)}
            </Text>
          </View>
        </View>

        {/* Time */}
        {event.startTime && (
          <View className="px-6 mb-4">
            <View className="flex-row items-center gap-3">
              <View className={`w-10 h-10 rounded-lg items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-white/30'}`}>
                <Clock size={20} color="white" />
              </View>
              <Text className="text-white text-base">
                {event.startTime} {event.endTime ? `- ${event.endTime}` : ''}
              </Text>
            </View>
          </View>
        )}

        {/* Invited Members (for meetings) */}
        {event.type === 'meeting' && event.invitedMembers && event.invitedMembers.length > 0 && (
          <View className="px-6 mb-4">
            <View className="flex-row items-start gap-3">
              <View className={`w-10 h-10 rounded-lg items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-white/30'}`}>
                <Users size={20} color="white" />
              </View>
              <View className="flex-1">
                <View className="flex-row flex-wrap gap-2 mb-2">
                  {event.invitedMembers.slice(0, 3).map((_, idx) => (
                    <View
                      key={idx}
                      className={`w-10 h-10 rounded-full ${darkMode ? 'bg-gray-600' : 'bg-white/40'}`}
                      style={{ marginLeft: idx > 0 ? -8 : 0 }}
                    />
                  ))}
                </View>
              </View>
            </View>
          </View>
        )}

        {/* Venue (for offline events/meetings) or Meeting Link (for online meetings) */}
        {event.type !== 'reminder' && (
          <View className="px-6 mb-4">
            <View className="flex-row items-start gap-3">
              <View className={`w-10 h-10 rounded-lg items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-white/30'}`}>
                {event.isOnline ? <LinkIcon size={20} color="white" /> : <MapPin size={20} color="white" />}
              </View>
              <View className="flex-1">
                {event.isOnline ? (
                  <>
                    <Text className="text-white text-base mb-2">Online Meeting</Text>
                    <TouchableOpacity 
                      onPress={openMeetingLink}
                      className={`p-3 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-white/30'}`}
                    >
                      <Text className="text-cyan-300 text-sm" numberOfLines={1}>
                        {event.meetingLink}
                      </Text>
                    </TouchableOpacity>
                  </>
                ) : (
                  <>
                    <Text className="text-white text-base mb-3">
                      {event.venue}
                    </Text>
                    {/* Map Placeholder */}
                    <View className={`h-40 rounded-2xl overflow-hidden ${darkMode ? 'bg-gray-700' : 'bg-white/30'}`}>
                      <View className="flex-1 items-center justify-center">
                        <MapPin size={40} color="white" />
                        <Text className="text-white/60 text-sm mt-2">Map View</Text>
                      </View>
                    </View>
                  </>
                )}
              </View>
            </View>
          </View>
        )}

        {/* Invited Members Emails (for online meetings) */}
        {event.type === 'meeting' && event.isOnline && event.invitedMembers && (
          <View className="px-6 mb-4">
            <View className="flex-row items-start gap-3">
              <View className={`w-10 h-10 rounded-lg items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-white/30'}`}>
                <Mail size={20} color="white" />
              </View>
              <View className="flex-1">
                <Text className="text-white text-base font-semibold mb-2">Invited Members</Text>
                {event.invitedMembers.map((email, idx) => (
                  <Text key={idx} className="text-white/80 text-sm mb-1">
                    • {email}
                  </Text>
                ))}
              </View>
            </View>
          </View>
        )}

        {/* Task List (for meetings/events) */}
        {event.type !== 'reminder' && tasks && tasks.length > 0 && (
          <View className="px-6 mb-24">
            <View className="flex-row items-center gap-3 mb-4">
              <View className={`w-10 h-10 rounded-lg items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-white/30'}`}>
                <ClipboardList size={20} color="white" />
              </View>
              <Text className="text-white text-lg font-bold">Task List</Text>
            </View>

            {tasks.map((task) => (
              <TouchableOpacity
                key={task.id}
                onPress={() => toggleTask(task.id)}
                className={`flex-row items-center gap-3 p-4 rounded-2xl mb-3 ${
                  darkMode ? 'bg-gray-700' : 'bg-white/30'
                }`}
              >
                <View className={`w-6 h-6 rounded-lg border-2 items-center justify-center ${
                  task.completed 
                    ? 'bg-cyan-500 border-cyan-500' 
                    : 'border-white/50'
                }`}>
                  {task.completed ? (
                    <CheckSquare size={20} color="white" />
                  ) : (
                    <Square size={20} color="white" />
                  )}
                </View>
                <Text className={`flex-1 text-base ${
                  task.completed 
                    ? 'text-white/50 line-through' 
                    : 'text-white'
                }`}>
                  {task.title}
                </Text>
                <TouchableOpacity>
                  <MoreVertical size={20} color="rgba(255,255,255,0.5)" />
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Reminder specific content */}
        {event.type === 'reminder' && (
          <View className="px-6 mb-24">
            <View className={`p-6 rounded-2xl ${darkMode ? 'bg-gray-700' : 'bg-white/30'}`}>
              <Text className="text-white text-center text-base">
                You will be reminded at the scheduled time
              </Text>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaWrapper>
  );
}
