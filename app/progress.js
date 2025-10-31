import React, { useState, useEffect } from 'react';
import { Text, View, Pressable, useColorScheme, ScrollView } from 'react-native';
import { styled } from 'nativewind';
import { MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Svg, Circle } from 'react-native-svg';
import { useRoute } from 'expo-router';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledPressable = styled(Pressable);
const StyledScrollView = styled(ScrollView);
const StyledSafeAreaView = styled(SafeAreaView);

const ProgressCircle = ({ progress, size = 160 }) => {
  const strokeWidth = 12;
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
        <StyledText className="text-4xl font-bold text-text-light dark:text-white">{progress}%</StyledText>
        <StyledText className="text-sm text-text-muted-light dark:text-text-muted-dark">Complete</StyledText>
      </View>
    </View>
  );
};

const streakData = [60, 30, 80, 85, 95, 100, 0]; // Percentages

export default function ProgressScreen() {
  const [timePeriod, setTimePeriod] = useState('Week');
  const route = useRoute();
  const { capture } = route.params || {};
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === 'dark';

  useEffect(() => {
    if (capture) {
      setTimeout(() => capture('progress'), 1000);
    }
  }, [capture]);

  const containerClass = `flex-1 ${isDarkMode ? 'bg-background-dark' : 'bg-background-dark'}`;
  const textClass = isDarkMode ? 'text-text-dark' : 'text-text-light';
  const cardClass = `rounded-lg p-5 shadow-sm ${isDarkMode ? 'bg-card-dark' : 'bg-card-light'}`;
  const mutedTextClass = isDarkMode ? 'text-text-muted-dark' : 'text-text-muted-light';

  return (
    <StyledSafeAreaView className={containerClass}>
      <StyledScrollView>
        {/* Top App Bar */}
        <StyledView className="flex-row items-center p-4 pb-2">
          <StyledPressable className="w-12">
            <MaterialIcons name="arrow-back" size={24} className={textClass} />
          </StyledPressable>
          <StyledText style={{ fontFamily: 'PlusJakartaSans_700Bold' }} className={`text-lg text-center flex-1 ${textClass}`}>My Progress</StyledText>
          <StyledPressable className="w-12 items-end">
            <MaterialIcons name="more-vert" size={24} className={textClass} />
          </StyledPressable>
        </StyledView>

        {/* Segmented Buttons */}
        <StyledView className="px-4 py-3">
            <StyledView className="flex-row h-12 rounded-lg bg-gray-200 dark:bg-[#28392e] p-1.5">
                {['Week', 'Month', 'Year'].map(period => (
                    <StyledPressable
                        key={period}
                        onPress={() => setTimePeriod(period)}
                        className={`flex-1 items-center justify-center rounded-md ${timePeriod === period ? 'bg-card-light dark:bg-[#111813] shadow-sm' : ''}`}
                    >
                        <StyledText className={`text-sm font-medium ${timePeriod === period ? 'text-text-light dark:text-white' : mutedTextClass}`}>{period}</StyledText>
                    </StyledPressable>
                ))}
            </StyledView>
        </StyledView>

        <StyledView className="p-4">
            <StyledText style={{ fontFamily: 'PlusJakartaSans_700Bold' }} className={`text-2xl pt-5 pb-3 ${textClass}`}>This Week's Snapshot</StyledText>

            <StyledView className="mb-6 rounded-lg bg-card-light dark:bg-card-dark p-6 text-center shadow-sm items-center">
                <ProgressCircle progress={71} />
            </StyledView>

            <StyledView className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <StyledView className={cardClass}>
                    <StyledText className={`text-lg font-bold ${textClass}`}>Goal Completion</StyledText>
                    <StyledText className={`text-base mb-4 ${mutedTextClass}`}>You've completed 5 of 7 goals.</StyledText>
                    <StyledView className="flex-col gap-2">
                        <StyledView className="flex-row items-center justify-between">
                            <StyledText className={`text-sm font-medium ${textClass}`}>Progress</StyledText>
                            <StyledText className="text-sm font-medium text-primary">71%</StyledText>
                        </StyledView>
                        <StyledView className="h-2 rounded-full bg-gray-200 dark:bg-border-dark">
                            <StyledView className="h-2 rounded-full bg-primary" style={{ width: '71%' }} />
                        </StyledView>
                    </StyledView>
                </StyledView>

                <StyledView className={`${cardClass} flex-col items-start`}>
                    <StyledText className={`text-lg font-bold ${textClass}`}>Affirmations</StyledText>
                    <StyledText className={`text-base mb-4 ${mutedTextClass}`}>You're building a positive mindset.</StyledText>
                    <StyledView className="flex-row items-center gap-3 mt-auto">
                        <StyledView className="h-12 w-12 items-center justify-center rounded-full bg-secondary/20">
                            <MaterialIcons name="favorite" size={24} color="#FFD54F" />
                        </StyledView>
                        <StyledText className={`text-4xl font-bold ${textClass}`}>28</StyledText>
                    </StyledView>
                </StyledView>
            </StyledView>

            <StyledView className={`mt-4 rounded-lg p-5 shadow-sm ${cardClass}`}>
                <StyledView className="flex-row items-center justify-between mb-4">
                    <StyledView>
                        <StyledText className={`text-lg font-bold ${textClass}`}>Journaling Streak</StyledText>
                        <StyledText className={`text-base ${mutedTextClass}`}>You're on a <StyledText className="font-bold text-secondary">4-day streak!</StyledText></StyledText>
                    </StyledView>
                    <MaterialIcons name="local-fire-department" size={30} color="#FFD54F" />
                </StyledView>
                <StyledView className="flex-row h-32 items-end justify-between gap-2 border-t border-border-light dark:border-border-dark pt-4">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
                        <StyledView key={day} className="flex-1 h-full flex-col items-center justify-end gap-1">
                            <StyledView style={{ height: `${streakData[index]}%`}} className="w-3/4 rounded-t-full bg-primary/30 dark:bg-primary/20" />
                            <StyledText className={`text-xs ${mutedTextClass}`}>{day}</StyledText>
                        </StyledView>
                    ))}
                </StyledView>
            </StyledView>
        </StyledView>
      </StyledScrollView>
      <StyledView className="p-4 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm">
        <StyledPressable className="w-full bg-primary py-4 rounded-lg items-center justify-center flex-row gap-2">
            <MaterialIcons name="edit" size={20} color="white" />
            <StyledText className="text-base font-bold text-white">Start Today's Journal</StyledText>
        </StyledPressable>
      </StyledView>
    </StyledSafeAreaView>
  );
}