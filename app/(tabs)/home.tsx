import { Text, View, ScrollView } from "react-native";
import { Calendar } from 'react-native-calendars';
import { useState } from 'react';

export default function Home() {
  const [selected, setSelected] = useState('');

  return (
    <ScrollView className="flex-1 bg-white">
      <View className="p-4">
        <Text className="text-3xl font-bold text-gray-800 mb-2">Welcome to Trackeme!</Text>
        <Text className="text-lg text-gray-600 mb-6">Start tracking your adventures</Text>
        
        <Calendar
          onDayPress={day => {
            setSelected(day.dateString);
            console.log('selected day', day);
          }}
          markedDates={{
            [selected]: {
              selected: true,
              selectedColor: '#00adf5'
            }
          }}
          enableSwipeMonths={true}
          theme={{
            backgroundColor: '#ffffff',
            calendarBackground: '#ffffff',
            textSectionTitleColor: '#b6c1cd',
            selectedDayBackgroundColor: '#00adf5',
            selectedDayTextColor: '#ffffff',
            todayTextColor: '#00adf5',
            dayTextColor: '#2d4150',
            textDisabledColor: '#d9e1e8',
            monthTextColor: '#2d4150',
            textMonthFontWeight: 'bold',
            arrowColor: '#00adf5',
          }}
          style={{
            borderWidth: 1,
            borderColor: '#e5e7eb',
            borderRadius: 10,
          }}
        />
        
        {selected ? (
          <View className="mt-6 p-4 bg-blue-50 rounded-lg">
            <Text className="text-lg font-semibold text-gray-800">Selected Date:</Text>
            <Text className="text-base text-gray-600 mt-1">{selected}</Text>
          </View>
        ) : null}
      </View>
    </ScrollView>
  );
}
