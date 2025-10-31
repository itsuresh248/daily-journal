import React, { useState, useEffect } from 'react';
import { Text, View, Pressable, useColorScheme, ScrollView, ImageBackground } from 'react-native';
import { styled } from 'nativewind';
import { MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute } from 'expo-router';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledPressable = styled(Pressable);
const StyledScrollView = styled(ScrollView);
const StyledSafeAreaView = styled(SafeAreaView);
const StyledImageBackground = styled(ImageBackground);

const categories = ['Positivity', 'Motivation', 'Self-Love', 'Gratitude', 'Calm'];

const affirmations = [
  {
    text: 'I am capable of achieving my goals.',
    category: 'Motivation',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAVc3z16Kf-8STPrmhinxuaeNY0LoLNX05pOHbmF3SPi-bEJhthBZ853RtDhqlynxLFL8tHqwqExiGBZjpDhT2yV6dsg4_7UsGs7JUuO6laHuYqK_rH_RSWZynZClFHSgLolkq-6gj1qxRBETb2Cw_I0nuUX3pbjvjIa54mdhYVjK1AHFnoz7C11DaUuuCyLom8Zpg3DCYEVSNJAEaRpNs4spJfi3OjIxf2w4jrzQwOZzYUR7_h2vjW2E1OPxYgLX4kZscWayNOAbjP',
  },
  {
    text: 'I choose to be happy and to love myself today.',
    category: 'Self-Love',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCJ7DRN3jdlnVvwrSuvNUoXA03PZRjIxy4nu5grCXc9HsLr8ObJVm5Tuy5hskHXF855otNqfWhIagAzdY3sgWH5Do5MjJI1Kki9t-kNIeOypi-zPOUdn53Y2j-lVM5rYxLru56njRIwkJWoiwoUQeoOptccYbamRe0-O4mVhabTCEStkvoCEpG9-TSoOzsIAfWplfA4POlPS_8TI24_BaVrwJbfZrI0ue4CFe5HAxFWNyedGMS9Pgk291saIxUn_QqAV7pkPVegA6LI',
  },
  {
    text: 'I welcome positivity into my life.',
    category: 'Positivity',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJnM3_-HUuAOXEHFwJANANNkjqIk4oZnFLzyFYLw18QwAgxfcSwJlDXfxr5VDBWzvlgKCsXyiUncMIGVTScuk4P6I13Kt-vE8Bmaz-vB4GtnPmOxqOtWzMv0j-iXiGDPpvyqEANoRRH6m7iGQnHQvQiF356fFxBmrLntv3plWolxoHzqT_DN0tgrRmEs5q_x9zxUVPpt0RjOJeGdSlsdkuXG6JuqbCr5EOeGJgy8cZBxK25h3xCFz0CurLWp4pDD6hQNxJYSZCcWB5',
  },
];

export default function AffirmationsScreen() {
  const [activeCategory, setActiveCategory] = useState('Positivity');
  const route = useRoute();
  const { capture } = route.params || {};
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === 'dark';

  useEffect(() => {
    if (capture) {
      setTimeout(() => capture('affirmations'), 1000);
    }
  }, [capture]);

  const containerClass = `flex-1 ${isDarkMode ? 'bg-background-dark' : 'bg-background-light'}`;
  const textClass = isDarkMode ? 'text-zinc-100' : 'text-zinc-900';
  const mutedTextClass = isDarkMode ? 'text-zinc-400' : 'text-zinc-500';

  return (
    <StyledSafeAreaView className={containerClass}>
      {/* Top App Bar */}
      <StyledView className="flex-row items-center p-4 pb-2 justify-between sticky top-0 z-10 bg-opacity-80 backdrop-blur-sm">
        <StyledPressable className="w-12">
          <MaterialIcons name="arrow-back" size={24} className={textClass} />
        </StyledPressable>
        <StyledText style={{ fontFamily: 'PlusJakartaSans_700Bold' }} className={`text-lg text-center flex-1 ${textClass}`}>Affirmations</StyledText>
        <StyledView className="w-12" />
      </StyledView>

      <StyledScrollView>
        <StyledView className="px-4 pb-4">
          <StyledText style={{ fontFamily: 'PlusJakartaSans_700Bold' }} className={`text-2xl pt-5 pb-3 ${textClass}`}>What do you want to focus on today?</StyledText>
          <StyledScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row gap-3 -mx-4 px-4">
            {categories.map((cat) => (
              <StyledPressable
                key={cat}
                onPress={() => setActiveCategory(cat)}
                className={`h-10 items-center justify-center rounded-full px-5 ${activeCategory === cat ? 'bg-primary' : (isDarkMode ? 'bg-zinc-800' : 'bg-zinc-200')}`}
              >
                <StyledText className={`text-sm font-medium ${activeCategory === cat ? 'text-white' : textClass}`}>{cat}</StyledText>
              </StyledPressable>
            ))}
          </StyledScrollView>
        </StyledView>

        <StyledView className="flex-col gap-4 px-4 pb-28">
          {affirmations
            .filter((aff) => aff.category === activeCategory)
            .map((affirmation, index) => (
              <StyledView key={index} className={`w-full rounded-xl ${isDarkMode ? 'bg-zinc-900/50' : 'bg-zinc-100'}`}>
                <StyledImageBackground
                  source={{ uri: affirmation.image }}
                  className="w-full h-48 bg-cover rounded-t-xl overflow-hidden"
                />
                <StyledView className="p-4">
                  <StyledText style={{ fontFamily: 'PlusJakartaSans_700Bold' }} className={`text-lg ${textClass}`}>{affirmation.text}</StyledText>
                  <StyledView className="flex-row items-center justify-between pt-2">
                    <StyledText className={`text-base ${mutedTextClass}`}>From '{affirmation.category}' category</StyledText>
                    <StyledPressable className="w-10 h-10 items-center justify-center rounded-full bg-primary/20">
                      <MaterialIcons name="favorite" size={20} color="#019863" />
                    </StyledPressable>
                  </StyledView>
                </StyledView>
              </StyledView>
            ))}
        </StyledView>
      </StyledScrollView>
      <StyledPressable className="absolute bottom-6 right-6 w-14 h-14 rounded-full bg-primary items-center justify-center shadow-lg">
        <MaterialIcons name="add" size={28} color="white" />
      </StyledPressable>
    </StyledSafeAreaView>
  );
}