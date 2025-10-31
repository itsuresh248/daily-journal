import React, { useEffect } from 'react';
import { Text, View, Pressable, useColorScheme, Image, ScrollView } from 'react-native';
import { styled } from 'nativewind';
import { MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import { useRouter, useRoute } from 'expo-router';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledPressable = styled(Pressable);
const StyledImage = styled(Image);
const StyledScrollView = styled(ScrollView);

const dailyGoals = [
  { text: 'Meditate for 10 minutes', completed: true },
  { text: 'Drink 8 glasses of water', completed: true },
  { text: 'Read one chapter of a book', completed: false },
  { text: 'Go for a 15-minute walk', completed: false },
];

export default function HomeScreen() {
  const router = useRouter();
  const route = useRoute();
  const { capture } = route.params || {};
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === 'dark';

  useEffect(() => {
    if (capture) {
      setTimeout(() => capture('home'), 1000);
    }
  }, [capture]);

  const containerClass = `flex-1 ${isDarkMode ? 'bg-background-dark' : 'bg-background-light'}`;
  const textClass = isDarkMode ? 'text-white' : 'text-slate-900';
  const mutedTextClass = isDarkMode ? 'text-slate-400' : 'text-slate-600';
  const cardClass = `rounded-xl p-4 ${isDarkMode ? 'bg-black/20' : 'bg-white/50'}`;

  const completedGoals = dailyGoals.filter(goal => goal.completed).length;
  const progress = (completedGoals / dailyGoals.length) * 100;

  return (
    <StyledView className={containerClass}>
      <StyledScrollView className="flex-1">
        <StyledView className="flex-row items-center p-4 pb-2 justify-between sticky top-0 z-10">
          <StyledImage source={{ uri: 'https://i.pravatar.cc/150?u=a042581f4e29026704d' }} className="w-10 h-10 rounded-full" />
          <StyledText style={{ fontFamily: 'PlusJakartaSans_700Bold' }} className={`text-lg ${textClass} flex-1 ml-4`}>Good Morning, Alex</StyledText>
          <MaterialIcons name="notifications-none" size={28} color={isDarkMode ? 'white' : 'black'} />
        </StyledView>

        <StyledView className="p-4 gap-6">
          <StyledPressable onPress={() => router.push('/progress')}>
            <StyledView className={cardClass}>
              <StyledView className="flex-col gap-3">
                <StyledView className="flex-row justify-between items-center">
                  <StyledText style={{ fontFamily: 'PlusJakartaSans_700Bold' }} className={`text-lg ${textClass}`}>Daily Goals</StyledText>
                  <StyledText className={`text-sm ${mutedTextClass}`}>{completedGoals} of {dailyGoals.length} complete</StyledText>
                </StyledView>
                <StyledView className="h-2 rounded-full bg-primary/20">
                  <StyledView className="h-2 rounded-full bg-primary" style={{ width: `${progress}%` }} />
                </StyledView>
              </StyledView>
              <StyledView className="divide-y divide-slate-200 dark:divide-slate-800">
                {dailyGoals.map((goal, index) => (
                  <StyledView key={index} className="flex-row items-center gap-x-4 py-3">
                    <StyledView className={`w-6 h-6 rounded-lg border-2 ${goal.completed ? 'bg-primary border-primary' : 'border-primary/50'}`}>
                      {goal.completed && <MaterialIcons name="check" size={16} color="white" />}
                    </StyledView>
                    <StyledText className={`${textClass} ${goal.completed ? 'line-through text-slate-500' : ''}`}>{goal.text}</StyledText>
                  </StyledView>
                ))}
              </StyledView>
            </StyledView>
          </StyledPressable>

          <StyledText style={{ fontFamily: 'PlusJakartaSans_700Bold' }} className={`text-2xl pt-2 ${textClass}`}>Today's Affirmation</StyledText>

          <StyledPressable onPress={() => router.push('/affirmations')}>
            <StyledView className={cardClass}>
              <StyledImage source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDqTcdUc6XXsBA-qpggqYNceKDE6dBOPU5dclaqFZmf917ST5OkAmfs0koVoDwo_14-ahJiZRk3Hea8CgiyqG3R5dGzF2xoFDWxFCVyNh2XGS72VzU9ywvUxNUbFcMIrYjagW_o5IZuF9GPMf19LgikKViA0mQEsuAZMGqKJZfmyHqmHqKvZr5qi5S08yL5LNXkJmQzSMc-rtYuAAE0h6rrcvk2-uTvbC_O8UnymbWGrEjjyEsy3Q0Dmt9vawX2fKgCE4wP5HAZD4uf' }} className="w-full h-40 rounded-lg" />
              <StyledView className="flex-col items-start gap-4 pt-4">
                <StyledText className={`text-lg font-medium ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>I approach today with a positive mindset and an open heart.</StyledText>
                <StyledView className="flex-row items-center gap-2">
                  <StyledPressable className="w-10 h-10 rounded-full bg-primary/20 items-center justify-center">
                    <MaterialIcons name="favorite-border" size={24} color={isDarkMode ? 'white' : 'black'} />
                  </StyledPressable>
                  <StyledPressable className="w-10 h-10 rounded-full bg-primary/20 items-center justify-center">
                    <MaterialIcons name="share" size={24} color={isDarkMode ? 'white' : 'black'} />
                  </StyledPressable>
                </StyledView>
              </StyledView>
            </StyledView>
          </StyledPressable>
        </StyledView>
      </StyledScrollView>

      <StyledPressable
        onPress={() => router.push('/journal')}
        className="absolute bottom-24 right-4 z-20 w-16 h-16 rounded-full bg-primary items-center justify-center shadow-lg"
      >
        <MaterialIcons name="add" size={32} color={isDarkMode ? 'black' : 'white'} />
      </StyledPressable>

      <StyledView className="h-20 px-4 flex-row justify-around items-center border-t border-slate-200 dark:border-slate-800 bg-background-light/80 dark:bg-background-dark/80">
        <StyledPressable className="items-center gap-1">
          <MaterialIcons name="home" size={24} color="#019863" />
          <StyledText className="text-xs font-medium text-primary">Home</StyledText>
        </StyledPressable>
        <StyledPressable onPress={() => router.push('/journal')} className="items-center gap-1">
          <MaterialCommunityIcons name="book-open-variant" size={24} color={isDarkMode ? '#94a3b8' : '#64748b'} />
          <StyledText className={`text-xs font-medium ${mutedTextClass}`}>Journal</StyledText>
        </StyledPressable>
        <StyledPressable onPress={() => router.push('/goals')} className="items-center gap-1">
          <MaterialCommunityIcons name="check-circle-outline" size={24} color={isDarkMode ? '#94a3b8' : '#64748b'} />
          <StyledText className={`text-xs font-medium ${mutedTextClass}`}>Goals</StyledText>
        </StyledPressable>
        <StyledPressable className="items-center gap-1">
          <MaterialIcons name="settings" size={24} color={isDarkMode ? '#94a3b8' : '#64748b'} />
          <StyledText className={`text-xs font-medium ${mutedTextClass}`}>Settings</StyledText>
        </StyledPressable>
      </StyledView>
    </StyledView>
  );
}