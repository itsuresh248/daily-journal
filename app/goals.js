import React, { useState, useEffect } from 'react';
import { Text, View, TextInput, Pressable, useColorScheme, ScrollView } from 'react-native';
import { styled } from 'nativewind';
import { MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Svg, Circle } from 'react-native-svg';
import { useRoute, useRouter } from 'expo-router';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledPressable = styled(Pressable);
const StyledTextInput = styled(TextInput);
const StyledScrollView = styled(ScrollView);
const StyledSafeAreaView = styled(SafeAreaView);

const categories = [
  { name: 'Health', progress: 65, activeGoals: 3 },
  { name: 'Career', progress: 25, activeGoals: 1 },
  { name: 'Personal Growth', progress: 80, activeGoals: 5 },
  { name: 'Finance', progress: 50, activeGoals: 2 },
];

const goals = [
  { name: 'Run a 5k', due: 'Tomorrow', progress: 45, completed: false, subGoals: [
    { name: 'Buy new running shoes', completed: true },
    { name: 'Run 1k without stopping', completed: false },
  ]},
  { name: 'Read 1 chapter of a book', due: 'Today', progress: 0, completed: false, subGoals: [] },
];

const ProgressCircle = ({ progress, size = 80 }) => {
  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <Circle
          stroke="#e5e7eb"
          fill="none"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
        />
        <Circle
          stroke="#019863"
          fill="none"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
      <View className="absolute inset-0 flex items-center justify-center">
        <StyledText className="text-base font-bold text-zinc-900 dark:text-white">{progress}%</StyledText>
      </View>
    </View>
  );
};

export default function GoalsScreen() {
  const [activeTab, setActiveTab] = useState('Active');
  const router = useRouter();
  const route = useRoute();
  const { capture } = route.params || {};
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === 'dark';

  useEffect(() => {
    if (capture) {
      setTimeout(() => capture('goals'), 1000);
    }
  }, [capture]);

  const containerClass = `flex-1 ${isDarkMode ? 'bg-background-dark' : 'bg-background-light'}`;
  const textClass = isDarkMode ? 'text-zinc-100' : 'text-zinc-900';
  const mutedTextClass = isDarkMode ? 'text-zinc-400' : 'text-zinc-500';
  const cardClass = `rounded-xl p-4 ${isDarkMode ? 'bg-zinc-800/50' : 'bg-zinc-200/50'}`;

  return (
    <StyledSafeAreaView className={containerClass}>
      <StyledScrollView>
        {/* Top App Bar */}
        <StyledView className="flex-row items-center p-4 pb-2 justify-between">
          <StyledPressable onPress={() => router.back()} className="w-12">
            <MaterialIcons name="arrow-back-ios" size={24} className={textClass} />
          </StyledPressable>
          <StyledText style={{ fontFamily: 'PlusJakartaSans_700Bold' }} className={`text-lg text-center flex-1 ${textClass}`}>My Goals</StyledText>
          <StyledPressable className="w-12 items-end">
            <MaterialIcons name="notifications-none" size={24} className={textClass} />
          </StyledPressable>
        </StyledView>

        {/* Search Bar */}
        <StyledView className="px-4 py-3">
          <StyledView className="flex-row items-center rounded-xl h-12 bg-zinc-200 dark:bg-zinc-800">
            <StyledView className="pl-4 pr-2">
              <MaterialIcons name="search" size={24} className={mutedTextClass} />
            </StyledView>
            <StyledTextInput
              placeholder="Find a goal..."
              className={`flex-1 h-full text-base ${textClass} placeholder:${mutedTextClass}`}
            />
          </StyledView>
        </StyledView>

        {/* Segmented Buttons */}
        <StyledView className="px-4 py-3">
          <StyledView className="flex-row h-10 rounded-xl bg-zinc-200 dark:bg-zinc-800 p-1">
            <StyledPressable
              onPress={() => setActiveTab('Active')}
              className={`flex-1 items-center justify-center rounded-lg ${activeTab === 'Active' ? 'bg-primary' : ''}`}
            >
              <StyledText className={`text-sm font-medium ${activeTab === 'Active' ? 'text-white' : mutedTextClass}`}>Active</StyledText>
            </StyledPressable>
            <StyledPressable
              onPress={() => setActiveTab('Completed')}
              className={`flex-1 items-center justify-center rounded-lg ${activeTab === 'Completed' ? 'bg-primary' : ''}`}
            >
              <StyledText className={`text-sm font-medium ${activeTab === 'Completed' ? 'text-white' : mutedTextClass}`}>Completed</StyledText>
            </StyledPressable>
          </StyledView>
        </StyledView>

        {/* Categories */}
        <StyledText style={{ fontFamily: 'PlusJakartaSans_700Bold' }} className={`text-lg px-4 pb-2 pt-4 ${textClass}`}>Categories</StyledText>
        <StyledView className="grid grid-cols-2 gap-4 p-4">
          {categories.map((cat, index) => (
            <StyledView key={index} className={`flex-col gap-3 rounded-xl p-4 ${cardClass}`}>
              <ProgressCircle progress={cat.progress} />
              <StyledView>
                <StyledText className={`text-base font-medium ${textClass}`}>{cat.name}</StyledText>
                <StyledText className={`text-sm ${mutedTextClass}`}>{cat.activeGoals} active goals</StyledText>
              </StyledView>
            </StyledView>
          ))}
        </StyledView>

        {/* Today's Goals */}
        <StyledText style={{ fontFamily: 'PlusJakartaSans_700Bold' }} className={`text-lg px-4 pb-2 pt-4 ${textClass}`}>Today's Goals</StyledText>
        <StyledView className="flex-col gap-3 px-4 pb-24">
          {goals.map((goal, index) => (
            <View key={index}>
              <StyledView className={`flex-row items-start gap-4 p-4 rounded-xl ${cardClass}`}>
                <StyledPressable className="mt-1">
                  <MaterialIcons name={goal.completed ? 'check-box' : 'check-box-outline-blank'} size={24} color="#019863" />
                </StyledPressable>
                <StyledView className="flex-1">
                  <StyledText className={`font-medium ${textClass}`}>{goal.name}</StyledText>
                  <StyledText className={`text-sm ${mutedTextClass}`}>Due: {goal.due}</StyledText>
                  <StyledView className="w-full bg-zinc-300 dark:bg-zinc-700 rounded-full h-1.5 mt-2">
                    <StyledView className="bg-primary h-1.5 rounded-full" style={{ width: `${goal.progress}%` }} />
                  </StyledView>
                </StyledView>
                <MaterialIcons name="expand-more" size={24} className={mutedTextClass} />
              </StyledView>
              {goal.subGoals.length > 0 && (
                <StyledView className="pl-8 pt-2 gap-2">
                  {goal.subGoals.map((sub, subIndex) => (
                    <StyledView key={subIndex} className={`flex-row items-center gap-4 p-2 rounded-xl border-l-2 border-primary/50 ${isDarkMode ? 'bg-zinc-800/20' : 'bg-zinc-200/20'}`}>
                      <MaterialIcons name={sub.completed ? 'check-box' : 'check-box-outline-blank'} size={20} color="#019863" />
                      <StyledText className={`flex-1 font-medium ${textClass} ${sub.completed ? 'line-through' : ''}`}>{sub.name}</StyledText>
                    </StyledView>
                  ))}
                </StyledView>
              )}
            </View>
          ))}
        </StyledView>
      </StyledScrollView>
       <StyledPressable className="absolute bottom-6 right-6 w-16 h-16 rounded-full bg-primary items-center justify-center shadow-lg">
        <MaterialIcons name="add" size={32} color="white" />
      </StyledPressable>
    </StyledSafeAreaView>
  );
}