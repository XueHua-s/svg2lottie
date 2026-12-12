import LottieView from 'lottie-react-native';
import pulse from './assets/pulse.json';

export default function Pulse() {
  return (
    <LottieView
      source={pulse}
      style={{ width: 64, height: 64 }}
      autoPlay
      loop
    />
  );
}
