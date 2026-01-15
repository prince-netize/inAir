import { Dimensions, StyleSheet } from 'react-native';
import { Fonts } from '../../assets/styles/Fontfamily';
const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({
  contentContainer: {
    alignItems: 'center',
  },
  slide: {
    width: width,
    height: height * 0.85,
    alignItems: 'center',
  },

  titleContainer: {
    marginTop: 40,
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontFamily: Fonts.MEDIUM,
    fontSize: 24,
    color: '#000',
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: Fonts.LBOLD,
    fontSize: 24,
    color: '#000',
    textAlign: 'center',
    marginTop: 10,
  },
  imageContainer: {
    marginTop: 40,
    alignItems: 'center',
  },
  image: {
    width: width * 0.85,
    height: height * 0.45,
  },
  divider: {
    width: width * 0.85,
    height: 1,
    backgroundColor: '#EAEAEA',
  },
  descriptionContainer: {
    marginTop: 40,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  description: {
    fontFamily: Fonts.REGULAR,
    fontSize: 16,
    color: '#000',
    textAlign: 'center',
  },
  buttonContainer: {
    marginTop: 20,
    alignItems: 'center',
    backgroundColor: '#1DA0AB',
    padding: 10,
    left: 20,
    borderRadius: 36,
    width: width * 0.9,
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontFamily: Fonts.LBOLD,
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
  },
});

export default styles;
