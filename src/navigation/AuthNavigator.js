import {
  createStackNavigator,
  TransitionPresets,
} from '@react-navigation/stack';
import { Platform } from 'react-native';
import Splash from '../screens/Splash';
import introScreen from '../screens/introScreen';

const Stack = createStackNavigator();

const screenFadeTransition = {
  cardStyleInterpolator: ({ current, next, layouts }) => {
    return {
      cardStyle: {
        opacity: current.progress,
      },
      overlayStyle: {
        opacity: current.progress.interpolate({
          inputRange: [0, 1],
          outputRange: [0, 0.5],
          extrapolate: 'clamp',
        }),
      },
    };
  },
};

const StackScreens = ({ navigation, redirect }) => {
  return (
    <Stack.Navigator
      initialRouteName={'splash'}
      screenOptions={
        Platform.OS === 'android'
          ? {
              ...TransitionPresets.SlideFromRightIOS,
              cardStyleInterpolator: screenFadeTransition.cardStyleInterpolator,
            }
          : {
              ...TransitionPresets.ScaleFromCenterAndroid,
            }
      }
    >
      <Stack.Screen
        name="splash"
        component={Splash}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Intro"
        component={introScreen}
        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
};

export default StackScreens;
