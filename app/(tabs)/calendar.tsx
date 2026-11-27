import { View, Text, ScrollView, TouchableOpacity, Modal, TextInput } from 'react-native';
import SafeAreaWrapper from '../../components/SafeAreaWrapper';
import { useState, useMemo } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { Calendar } from 'react-native-calendars';
import { useRouter } from 'expo-router';
import { ArrowLeft, Plus } from 'lucide-react-native';

interface Event {
  id: number;
  title: string;
  date: string;
  startTime?: string;
  endTime?: string;
  type: 'event' | 'meeting' | 'reminder';
  color: string;
  allDay: boolean;
  description?: string;
  venue?: string;
  meetingLink?: string;
  isOnline?: boolean;
  invitedMembers?: string[];
  taskList?: { id: number; title: string; completed: boolean }[];
}

export default function CalendarPage() {
  const { darkMode } = useTheme();
  const router = useRouter();
  const [selected, setSelected] = useState(new Date().toISOString().split('T')[0]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [eventType, setEventType] = useState<'event' | 'meeting' | 'reminder'>('event');
  
  // Form states
  const [eventTitle, setEventTitle] = useState('');
  const [eventDate, setEventDate] = useState(new Date().toISOString().split('T')[0]);
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('10:00');
  const [isAllDay, setIsAllDay] = useState(false);
  const [description, setDescription] = useState('');

  const [events, setEvents] = useState<Event[]>([
    // Today's events
    {
      id: 1,
      title: "Team Standup",
      date: new Date().toISOString().split('T')[0],
      startTime: '09:00',
      endTime: '09:30',
      type: 'meeting',
      color: '#FED7AA',
      allDay: false,
      description: 'Daily team sync meeting to discuss progress and blockers',
      isOnline: true,
      meetingLink: 'https://meet.google.com/abc-defg-hij',
      invitedMembers: ['john.doe@company.com', 'jane.smith@company.com', 'mike.johnson@company.com'],
      taskList: [
        { id: 1, title: 'Prepare standup notes', completed: false },
        { id: 2, title: 'Review yesterday\'s work', completed: true }
      ]
    },
    {
      id: 2,
      title: "Pay Bills Reminder",
      date: new Date().toISOString().split('T')[0],
      startTime: '14:00',
      type: 'reminder',
      color: '#F9A8D4',
      allDay: false,
      description: 'Pay electricity and water bills before deadline'
    },
    {
      id: 3,
      title: "Gym Workout",
      date: new Date().toISOString().split('T')[0],
      startTime: '18:00',
      endTime: '19:30',
      type: 'event',
      color: '#93C5FD',
      allDay: false,
      description: 'Evening workout session at Fitness Center',
      venue: 'Gold\'s Gym, Downtown',
      isOnline: false
    },
    // Tomorrow
    {
      id: 4,
      title: "Client Presentation",
      date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
      startTime: '10:00',
      endTime: '11:30',
      type: 'meeting',
      color: '#FED7AA',
      allDay: false,
      description: 'Q4 project presentation to client stakeholders',
      venue: 'Conference Room A, Office Building',
      isOnline: false,
      taskList: [
        { id: 1, title: 'Finalize presentation slides', completed: false },
        { id: 2, title: 'Print handouts', completed: false },
        { id: 3, title: 'Test projector setup', completed: true }
      ]
    },
    {
      id: 5,
      title: "Doctor Appointment",
      date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
      startTime: '15:00',
      endTime: '16:00',
      type: 'reminder',
      color: '#F9A8D4',
      allDay: false,
      description: 'Annual checkup at City Hospital - Dr. Smith'
    },
    // Day after tomorrow
    {
      id: 6,
      title: "Sarah's Birthday Party",
      date: new Date(Date.now() + 172800000).toISOString().split('T')[0],
      startTime: '19:00',
      type: 'event',
      color: '#93C5FD',
      allDay: false,
      description: 'Birthday celebration at The Garden Restaurant',
      venue: 'The Garden Restaurant, 123 Main St',
      isOnline: false
    },
    {
      id: 7,
      title: "Project Deadline",
      date: new Date(Date.now() + 172800000).toISOString().split('T')[0],
      type: 'reminder',
      color: '#F9A8D4',
      allDay: true,
      description: 'Submit final project deliverables to client'
    },
    // Next week
    {
      id: 8,
      title: "Team Building Event",
      date: new Date(Date.now() + 604800000).toISOString().split('T')[0],
      type: 'event',
      color: '#93C5FD',
      allDay: true,
      description: 'Company team building activities and outdoor games',
      venue: 'Central Park, Picnic Area 5',
      isOnline: false
    },
    {
      id: 9,
      title: "Budget Review Meeting",
      date: new Date(Date.now() + 604800000).toISOString().split('T')[0],
      startTime: '14:00',
      endTime: '15:30',
      type: 'meeting',
      color: '#FED7AA',
      allDay: false,
      description: 'Monthly budget review with finance team',
      isOnline: true,
      meetingLink: 'https://zoom.us/j/123456789',
      invitedMembers: ['finance@company.com', 'cfo@company.com', 'manager@company.com'],
      taskList: [
        { id: 1, title: 'Prepare budget report', completed: false },
        { id: 2, title: 'Collect expense receipts', completed: true }
      ]
    },
    {
      id: 10,
      title: "Car Service Reminder",
      date: new Date(Date.now() + 604800000).toISOString().split('T')[0],
      startTime: '10:00',
      type: 'reminder',
      color: '#F9A8D4',
      allDay: false,
      description: 'Take car for regular maintenance at AutoCare'
    },
    // Two weeks ahead
    {
      id: 11,
      title: "Conference Day 1",
      date: new Date(Date.now() + 1209600000).toISOString().split('T')[0],
      type: 'event',
      color: '#93C5FD',
      allDay: true,
      description: 'Tech Conference 2024 - Day 1: Keynote and workshops',
      venue: 'Convention Center, Hall A',
      isOnline: false
    },
    {
      id: 12,
      title: "Dentist Appointment",
      date: new Date(Date.now() + 1209600000).toISOString().split('T')[0],
      startTime: '11:00',
      endTime: '12:00',
      type: 'reminder',
      color: '#F9A8D4',
      allDay: false,
      description: 'Dental cleaning appointment with Dr. Johnson'
    },
    {
      id: 13,
      title: "Product Launch Meeting",
      date: new Date(Date.now() + 1296000000).toISOString().split('T')[0],
      startTime: '09:00',
      endTime: '12:00',
      type: 'meeting',
      color: '#FED7AA',
      allDay: false,
      description: 'New product launch strategy meeting with marketing team',
      isOnline: true,
      meetingLink: 'https://teams.microsoft.com/l/meetup-join/xyz',
      invitedMembers: ['marketing@company.com', 'sales@company.com', 'product@company.com'],
      taskList: [
        { id: 1, title: 'Create launch timeline', completed: false },
        { id: 2, title: 'Design marketing materials', completed: false },
        { id: 3, title: 'Set up landing page', completed: true }
      ]
    },
    {
      id: 14,
      title: "Wedding Anniversary",
      date: new Date(Date.now() + 1814400000).toISOString().split('T')[0],
      type: 'event',
      color: '#93C5FD',
      allDay: true,
      description: 'Celebrate anniversary with dinner at favorite restaurant',
      venue: 'La Bella Vista Restaurant',
      isOnline: false
    },
    {
      id: 15,
      title: "Quarterly Review",
      date: new Date(Date.now() + 2592000000).toISOString().split('T')[0],
      startTime: '13:00',
      endTime: '16:00',
      type: 'meeting',
      color: '#FED7AA',
      allDay: false,
      description: 'Q4 performance review with management team',
      venue: 'Executive Conference Room',
      isOnline: false,
      taskList: [
        { id: 1, title: 'Prepare performance report', completed: false },
        { id: 2, title: 'Gather team feedback', completed: false }
      ]
    },
    {
      id: 16,
      title: "Renew Insurance",
      date: new Date(Date.now() + 2592000000).toISOString().split('T')[0],
      type: 'reminder',
      color: '#F9A8D4',
      allDay: true,
      description: 'Renew health insurance policy before expiration'
    },
    {
      id: 17,
      title: "Yoga Class",
      date: new Date(Date.now() + 259200000).toISOString().split('T')[0],
      startTime: '07:00',
      endTime: '08:00',
      type: 'event',
      color: '#93C5FD',
      allDay: false,
      description: 'Morning yoga session with instructor Sarah',
      venue: 'Zen Yoga Studio, Room 2',
      isOnline: false
    },
    {
      id: 18,
      title: "Interview - Senior Developer",
      date: new Date(Date.now() + 345600000).toISOString().split('T')[0],
      startTime: '11:00',
      endTime: '12:00',
      type: 'meeting',
      color: '#FED7AA',
      allDay: false,
      description: 'Technical interview for senior developer position',
      isOnline: true,
      meetingLink: 'https://meet.google.com/interview-xyz',
      invitedMembers: ['hr@company.com', 'tech-lead@company.com'],
      taskList: [
        { id: 1, title: 'Review candidate resume', completed: true },
        { id: 2, title: 'Prepare technical questions', completed: false }
      ]
    },
    {
      id: 19,
      title: "Submit Tax Documents",
      date: new Date(Date.now() + 432000000).toISOString().split('T')[0],
      type: 'reminder',
      color: '#F9A8D4',
      allDay: true,
      description: 'Deadline for tax document submission to accountant'
    },
    {
      id: 20,
      title: "Concert Night",
      date: new Date(Date.now() + 518400000).toISOString().split('T')[0],
      startTime: '20:00',
      type: 'event',
      color: '#93C5FD',
      allDay: false,
      description: 'Live music concert featuring The Rock Band',
      venue: 'City Arena, Section A',
      isOnline: false
    }
  ]);

  // Get events for selected date
  const selectedDateEvents = useMemo(() => {
    return events.filter(event => event.date === selected);
  }, [events, selected]);

  // Get upcoming events
  const upcomingEvents = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    return events.filter(event => event.date >= today);
  }, [events]);

  // Group upcoming events by date
  const groupedEvents = useMemo(() => {
    const grouped: { [key: string]: Event[] } = {};
    upcomingEvents.forEach(event => {
      if (!grouped[event.date]) {
        grouped[event.date] = [];
      }
      grouped[event.date].push(event);
    });
    return grouped;
  }, [upcomingEvents]);

  // Mark dates with events on calendar
  const markedDates = useMemo(() => {
    const marked: any = {};
    events.forEach(event => {
      if (!marked[event.date]) {
        marked[event.date] = { marked: true, dots: [] };
      }
    });
    marked[selected] = {
      ...marked[selected],
      selected: true,
      selectedColor: '#06b6d4'
    };
    return marked;
  }, [events, selected]);

  const handleAddEvent = () => {
    if (!eventTitle.trim()) return;

    const newEvent: Event = {
      id: Date.now(),
      title: eventTitle,
      date: eventDate,
      startTime: isAllDay ? undefined : startTime,
      endTime: isAllDay ? undefined : endTime,
      type: eventType,
      color: eventType === 'event' ? '#93C5FD' : eventType === 'meeting' ? '#FED7AA' : '#F9A8D4',
      allDay: isAllDay,
      description
    };

    setEvents([...events, newEvent]);
    resetForm();
    setShowAddModal(false);
  };

  const resetForm = () => {
    setEventTitle('');
    setEventDate(new Date().toISOString().split('T')[0]);
    setStartTime('09:00');
    setEndTime('10:00');
    setIsAllDay(false);
    setDescription('');
    setEventType('event');
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  return (
    <SafeAreaWrapper className={darkMode ? 'bg-gray-900' : 'bg-cyan-400'}>
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="flex-row justify-between items-center px-6 pt-4 pb-4">
          <TouchableOpacity onPress={() => router.back()}>
            <ArrowLeft size={28} color={darkMode ? 'white' : '#111827'} />
          </TouchableOpacity>
          <Text className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Calendar</Text>
          <TouchableOpacity onPress={() => setShowAddModal(true)}>
            <Plus size={28} color={darkMode ? 'white' : '#111827'} />
          </TouchableOpacity>
        </View>

        {/* Calendar */}
        <View className={`mx-6 mb-6 rounded-3xl p-5 shadow-sm ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <Calendar
            onDayPress={day => {
              setSelected(day.dateString);
            }}
            markedDates={markedDates}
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
              dotColor: '#06b6d4',
              selectedDotColor: '#ffffff',
            }}
          />
        </View>

        {/* Selected Date Events */}
        {selectedDateEvents.length > 0 && (
          <View className="px-6 mb-6">
            <Text className={`text-base font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              {formatDate(selected)}
            </Text>
            {selectedDateEvents.map(event => (
              <TouchableOpacity
                key={event.id}
                onPress={() => router.push({
                  pathname: '/(tabs)/event-detail',
                  params: { event: JSON.stringify(event) }
                })}
                className="rounded-2xl p-4 mb-3"
                style={{ backgroundColor: event.color }}
              >
                <View className="flex-row justify-between items-center">
                  <Text className="text-gray-900 font-semibold">{event.title}</Text>
                  <Text className="text-gray-700 text-sm">
                    {event.allDay ? 'All day' : event.endTime ? `${event.startTime} - ${event.endTime}` : event.startTime}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Upcoming Events */}
        <View className="px-6 mb-24">
          <Text className={`text-lg font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Upcoming events
          </Text>

          {Object.keys(groupedEvents).map(date => (
            <View key={date} className="mb-6">
              <Text className={`text-sm mb-3 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                {formatDate(date)}
              </Text>
              {groupedEvents[date].map(event => (
                <TouchableOpacity
                  key={event.id}
                  onPress={() => router.push({
                    pathname: '/(tabs)/event-detail',
                    params: { event: JSON.stringify(event) }
                  })}
                  className="rounded-2xl p-4 mb-3"
                  style={{ backgroundColor: event.color }}
                >
                  <View className="flex-row justify-between items-center">
                    <Text className="text-gray-900 font-semibold">{event.title}</Text>
                    <Text className="text-gray-700 text-sm">
                      {event.allDay ? 'All day' : event.endTime ? `${event.startTime} - ${event.endTime}` : event.startTime}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Add Event Modal */}
      <Modal
        visible={showAddModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowAddModal(false)}
      >
        <View className="flex-1 justify-end bg-black/50">
          <View className={`rounded-t-3xl p-6 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <View className="w-12 h-1 bg-gray-300 rounded-full self-center mb-6" />
            
            <Text className={`text-xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Add New Event
            </Text>

            <ScrollView showsVerticalScrollIndicator={false} className="max-h-96">
              {/* Event Type Selection */}
              <Text className={`text-sm font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Type
              </Text>
              <View className="flex-row gap-3 mb-4">
                <TouchableOpacity
                  onPress={() => setEventType('event')}
                  className={`flex-1 p-3 rounded-xl ${eventType === 'event' ? 'bg-cyan-500' : darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}
                >
                  <Text className={`text-center font-semibold ${eventType === 'event' ? 'text-white' : darkMode ? 'text-white' : 'text-gray-900'}`}>
                    Event
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setEventType('meeting')}
                  className={`flex-1 p-3 rounded-xl ${eventType === 'meeting' ? 'bg-cyan-500' : darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}
                >
                  <Text className={`text-center font-semibold ${eventType === 'meeting' ? 'text-white' : darkMode ? 'text-white' : 'text-gray-900'}`}>
                    Meeting
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setEventType('reminder')}
                  className={`flex-1 p-3 rounded-xl ${eventType === 'reminder' ? 'bg-cyan-500' : darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}
                >
                  <Text className={`text-center font-semibold ${eventType === 'reminder' ? 'text-white' : darkMode ? 'text-white' : 'text-gray-900'}`}>
                    Reminder
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Title */}
              <Text className={`text-sm font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Title
              </Text>
              <TextInput
                value={eventTitle}
                onChangeText={setEventTitle}
                placeholder="Enter event title"
                placeholderTextColor={darkMode ? '#9ca3af' : '#6b7280'}
                className={`p-4 rounded-xl mb-4 ${darkMode ? 'bg-gray-700 text-white' : 'bg-gray-100 text-gray-900'}`}
              />

              {/* Date */}
              <Text className={`text-sm font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Date
              </Text>
              <TextInput
                value={eventDate}
                onChangeText={setEventDate}
                placeholder="YYYY-MM-DD"
                placeholderTextColor={darkMode ? '#9ca3af' : '#6b7280'}
                className={`p-4 rounded-xl mb-4 ${darkMode ? 'bg-gray-700 text-white' : 'bg-gray-100 text-gray-900'}`}
              />

              {/* All Day Toggle */}
              <TouchableOpacity
                onPress={() => setIsAllDay(!isAllDay)}
                className="flex-row justify-between items-center mb-4"
              >
                <Text className={`text-sm font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  All Day
                </Text>
                <View className={`w-12 h-6 rounded-full ${isAllDay ? 'bg-cyan-500' : 'bg-gray-300'}`}>
                  <View className={`w-5 h-5 rounded-full bg-white mt-0.5 ${isAllDay ? 'ml-6' : 'ml-0.5'}`} />
                </View>
              </TouchableOpacity>

              {/* Time Fields */}
              {!isAllDay && (
                <View className="flex-row gap-3 mb-4">
                  <View className="flex-1">
                    <Text className={`text-sm font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      Start Time
                    </Text>
                    <TextInput
                      value={startTime}
                      onChangeText={setStartTime}
                      placeholder="HH:MM"
                      placeholderTextColor={darkMode ? '#9ca3af' : '#6b7280'}
                      className={`p-4 rounded-xl ${darkMode ? 'bg-gray-700 text-white' : 'bg-gray-100 text-gray-900'}`}
                    />
                  </View>
                  <View className="flex-1">
                    <Text className={`text-sm font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      End Time
                    </Text>
                    <TextInput
                      value={endTime}
                      onChangeText={setEndTime}
                      placeholder="HH:MM"
                      placeholderTextColor={darkMode ? '#9ca3af' : '#6b7280'}
                      className={`p-4 rounded-xl ${darkMode ? 'bg-gray-700 text-white' : 'bg-gray-100 text-gray-900'}`}
                    />
                  </View>
                </View>
              )}

              {/* Description */}
              <Text className={`text-sm font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Description (Optional)
              </Text>
              <TextInput
                value={description}
                onChangeText={setDescription}
                placeholder="Add description"
                placeholderTextColor={darkMode ? '#9ca3af' : '#6b7280'}
                multiline
                numberOfLines={3}
                className={`p-4 rounded-xl mb-4 ${darkMode ? 'bg-gray-700 text-white' : 'bg-gray-100 text-gray-900'}`}
              />
            </ScrollView>

            {/* Action Buttons */}
            <View className="flex-row gap-3 mt-4">
              <TouchableOpacity
                onPress={() => {
                  resetForm();
                  setShowAddModal(false);
                }}
                className={`flex-1 p-4 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}
              >
                <Text className={`text-center font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Cancel
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleAddEvent}
                className="flex-1 p-4 rounded-xl bg-cyan-500"
              >
                <Text className="text-center font-semibold text-white">
                  Add Event
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaWrapper>
  );
}
