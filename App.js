import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet, Text, View, Dimensions, Image, ImageBackground } from 'react-native';
import { theme } from './config/theme';
import * as Font from 'expo-font';
import { BlurView } from 'expo-blur';

const {height, width} = Dimensions.get('window');

export default function App() {
  const [isFontsLoaded, setFontsLoaded] = useState(false);
// this would be used to check if the fonts have been loaded before rendering the rest of the screen
  const [isHappy, setEmotionToHappy] = useState(false)
// this would be used to change the state of the emotion to happy
  const [isSad, setEmotionToSad] = useState(false)
// this would be used to change the state of the emotion to sad
  const [isAngry, setEmotionToAnger] = useState(false)
// this would be used to change the state of the emotion to anger


  useEffect(() => {
    async function loadFonts() {
      await Font.loadAsync({
/* await function ensures the fonts are fully loaded before proceeding to loading the rest of the screen.*/
        'ClassicComicBoldItalic': require('./assets/fonts/Classic Comic Bold Italic.otf'),
        'ClassicComicBold': require('./assets/fonts/Classic Comic Bold.otf'),
        'ClassicComicItalic': require('./assets/fonts/Classic Comic Italic.otf'),
        'ClassicComicMediumItalic': require('./assets/fonts/Classic Comic Medium Italic.otf'),
        'ClassicComicMedium': require('./assets/fonts/Classic Comic Medium.otf'),
        'ClassicComic': require('./assets/fonts/Classic Comic.otf'),
        'ComicSansMS': require('./assets/fonts/Comic Sans MS.ttf'),
        'ComicMono-Bold': require('./assets/fonts/ComicMono-Bold.ttf'),
        'ComicMono': require('./assets/fonts/ComicMono.ttf'),
        'PatrickHand-Regular': require('./assets/fonts/PatrickHand-Regular.ttf'),
        'Schoolbell-Regular': require('./assets/fonts/Schoolbell-Regular.ttf'),
      });// the following are all the fonts that have been loaded from the fonts directory.
      setFontsLoaded(true);// sets the state of isFontsLoaded to true after the fonts have been loaded
    }
    loadFonts();
  }, []);// the empty array makes sure that the function is only called once when the page is loaded.
  if (!isFontsLoaded) {
    return null;// if the fonts have not been loaded, it would return a null value and not render anything on the screen.
  }
  return (
    <ImageBackground 
    source={require('./assets/images/emotion detector wallpaper.jpg')}
    style={styles.container}>
      <View style={styles.blurWrapperStyle}>
        <BlurView intensity={30} tint='systemChromeMaterialLight' style={styles.textBlurView}>
          <Text style={styles.headerStyle}>EMOTION DETECTOR!</Text>
        </BlurView>
      </View>
      <View style={styles.blurWrapperStyle}>
        <BlurView intensity={25} tint='systemThinMaterialLight' style={styles.emotionContainer}>
          <Image
          source={require("./assets/images/neutral-face.png")}
          style={styles.imageStyle}
          />
        </BlurView>
      </View>
      <View style={styles.blurWrapperStyle}>
        <BlurView intensity={30} tint='systemChromeMaterialLight' style={styles.textBlurView}>
          <Text style={styles.emotionText}>Your emotion is: </Text>
        </BlurView>
      </View>
      <StatusBar style="auto" />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.COLOURS.background,
    alignItems: 'center',
    justifyContent: 'center'
  },
  headerStyle: {
    fontSize: theme.FONTS.titleFontSize,
    fontFamily: theme.FONTS.usernameFontFamily,
  },
  emotionContainer: {
    width: width * 0.85,
    height: height * 0.4,
    borderRadius: theme.BUTTONS.smoothButtonRadius,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: height * 0.02
  },
  imageStyle: {
    width: width * 0.65,
    height: height * 0.3
  },
  blurWrapperStyle: {
    overflow: 'hidden',
    borderRadius: theme.BUTTONS.smoothButtonRadius,
  },
  textBlurView: {
    width: width * 0.8,
    height: height * 0.1,
    borderRadius: theme.BUTTONS.smoothButtonRadius,
    justifyContent: 'center',
    alignItems: 'center',

  },
  emotionText: {
    fontSize: theme.FONTS.regularFontSize,
    fontFamily: theme.FONTS.usernameFontFamily,
  },
});
