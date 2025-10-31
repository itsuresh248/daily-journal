import React, { useEffect } from 'react';
import { Text, View, TextInput, Pressable, useColorScheme, KeyboardAvoidingView, Platform } from 'react-native';
import { styled } from 'nativewind';
import { MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute } from 'expo-router';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledPressable = styled(Pressable);
const StyledTextInput = styled(TextInput);
const StyledSafeAreaView = styled(SafeAreaView);

export default function JournalEntryScreen() {
  const route = useRoute();
  const { capture } = route.params || {};
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === 'dark';

  useEffect(() => {
    if (capture) {
      setTimeout(() => capture('journal'), 1000);
    }
  }, [capture]);

  const containerClass = `flex-1 ${isDarkMode ? 'bg-background-dark' : 'bg-background-dark'}`;
  const textClass = isDarkMode ? 'text-zinc-100' : 'text-zinc-900';
  const mutedTextClass = isDarkMode ? 'text-zinc-400' : 'text-zinc-500';
  const inputClass = `flex-1 w-full text-base font-normal leading-relaxed p-0 ${textClass} placeholder:${mutedTextClass}`;

  return (
    <StyledSafeAreaView className={containerClass}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        {/* Top App Bar */}
        <StyledView className="flex-row items-center p-4 pb-2 justify-between">
          <StyledPressable>
            <MaterialIcons name="arrow-back-ios" size={24} className={mutedTextClass} />
          </StyledPressable>
          <StyledText style={{ fontFamily: 'PlusJakartaSans_700Bold' }} className={`text-lg text-center flex-1 ${textClass}`}>
            October 26, 2023
          </StyledText>
          <StyledPressable className="w-12 items-end">
            <MaterialIcons name="more-vert" size={24} className={mutedTextClass} />
          </StyledPressable>
        </StyledView>

        {/* Text Field */}
        <StyledView className="flex-1 px-4 py-3">
          <StyledTextInput
            multiline
            placeholder="What's on your mind?"
            className={inputClass}
            textAlignVertical="top"
          />
        </StyledView>

        {/* Toolbar */}
        <StyledView className="flex-row justify-between items-center px-4 py-3 border-t border-zinc-200 dark:border-zinc-800">
          <StyledView className="flex-row gap-2">
            <StyledPressable className={`p-2 ${mutedTextClass}`}>
              <MaterialIcons name="sell" size={24} />
            </StyledPressable>
            <StyledPressable className={`p-2 ${mutedTextClass}`}>
              <MaterialIcons name="format-bold" size={24} />
            </StyledPressable>
          </StyledView>
          <StyledPressable className="flex-row items-center justify-center rounded-lg h-10 bg-primary px-4 gap-2">
            <MaterialIcons name="check" size={20} color="white" />
            <StyledText className="text-sm font-bold text-white">Save</StyledText>
          </StyledPressable>
        </StyledView>
      </KeyboardAvoidingView>
    </StyledSafeAreaView>
  );
}