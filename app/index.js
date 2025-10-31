import { Text, View, Pressable, useColorScheme } from 'react-native';
import { styled } from 'nativewind';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter, useRoute } from 'expo-router';
import GoogleIcon from './components/icons/GoogleIcon';
import FacebookIcon from './components/icons/FacebookIcon';
import AppleIcon from './components/icons/AppleIcon';
import { useEffect } from 'react';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledPressable = styled(Pressable);

export default function WelcomeScreen() {
  const router = useRouter();
  const route = useRoute();
  const { capture } = route.params || {};
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === 'dark';

  useEffect(() => {
    if (capture) {
      setTimeout(() => capture('welcome'), 1000);
    }
  }, [capture]);

  const containerClass = `flex-1 items-center justify-center ${isDarkMode ? 'bg-background-dark' : 'bg-background-light'}`;
  const titleClass = `text-2xl font-bold tracking-tight text-center pb-2 ${isDarkMode ? 'text-white' : 'text-slate-800'}`;
  const buttonClass = `flex-row h-12 items-center justify-center rounded-lg px-5 shadow-sm ring-1 ring-inset ${isDarkMode ? 'bg-slate-800 ring-slate-700' : 'bg-white ring-slate-200'}`;
  const buttonTextClass = `text-base font-medium ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`;

  return (
    <StyledView className={containerClass}>
      <StyledView className="w-full max-w-md p-8">
        <StyledView className="flex items-center justify-center mb-6">
          <MaterialCommunityIcons name="flower-tulip" size={48} color={isDarkMode ? '#019863' : '#019863'} />
        </StyledView>
        <StyledText style={{ fontFamily: 'PlusJakartaSans_700Bold' }} className={titleClass}>
          Your space for growth and reflection.
        </StyledText>
        <StyledView className="w-full mt-8">
          <StyledView className="flex w-full flex-col items-stretch gap-3">
            <StyledPressable className={buttonClass}>
              <GoogleIcon width={20} height={20} className="mr-3" />
              <StyledText className={buttonTextClass}>Continue with Google</StyledText>
            </StyledPressable>
            <StyledPressable className={buttonClass}>
              <FacebookIcon width={20} height={20} className="mr-3" />
              <StyledText className={buttonTextClass}>Continue with Facebook</StyledText>
            </StyledPressable>
            <StyledPressable className={buttonClass}>
              <AppleIcon width={20} height={20} className="mr-3" />
              <StyledText className={buttonTextClass}>Continue with Apple</StyledText>
            </StyledPressable>
            <StyledPressable
              className="flex h-12 items-center justify-center rounded-lg bg-primary px-5"
              onPress={() => router.push('/home')}
            >
              <StyledText className="text-base font-bold tracking-wider text-background-dark">Sign Up with Email</StyledText>
            </StyledPressable>
          </StyledView>
        </StyledView>
        <StyledText className={`text-center pt-8 text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
          Already have an account?{' '}
          <StyledText className="font-medium text-primary">
            Log In
          </StyledText>
        </StyledText>
      </StyledView>
    </StyledView>
  );
}