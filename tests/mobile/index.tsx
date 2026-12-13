import { registerRootComponent } from 'expo';
import { useEffect, useRef, useState, type ComponentRef } from 'react';
import { AppState, Platform, Text, View } from 'react-native';
import { captureRef } from 'react-native-view-shot';
import LottieView from 'lottie-react-native';
import { ids, samples, type Sample } from './frames';
import pulse from './assets/pulse.json';
import payment from './assets/payment.json';
import equalizer from './assets/equalizer.json';

const sources = { pulse, payment, equalizer };
const pause = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
const send = async (name: string, body = '') => {
  const response = await fetch('http://127.0.0.1:8098/' + name, { method: 'POST', body });
  if (!response.ok) throw new Error(name + ': ' + await response.text());
};
type Stage = { id: Sample; frame?: number; loop?: boolean; reduced?: boolean };

function Playback() {
  const [stage, show] = useState<Stage | null>(null);
  const [status, setStatus] = useState('Measuring native playback');
  const view = useRef<ComponentRef<typeof View>>(null);
  const completions = useRef(0);
  useEffect(() => {
    const states: string[] = [];
    const subscription = AppState.addEventListener('change', value => {
      states.push(value);
      send('progress', value).catch(console.error);
    });
    const capture = async (name: string) => {
      if (!view.current) throw new Error('Missing animation view');
      await send('progress', 'Capturing ' + name);
      const image = await captureRef(view.current, { format: 'png', result: 'base64' });
      await send(name, image);
    };
    async function run() {
      await send('start', Platform.OS + ' ' + Platform.Version);
      await send('progress', 'Rendering ' + ids.join(', '));
      for (const id of ids) {
        for (const frame of samples[id]) {
          show({ id, frame });
          await pause(frame === 0 ? 1100 : 500);
          await capture(id + '-' + frame);
        }
        show(null);
        await pause(250);
      }

      // Test the app policy independently of the simulator's system settings.
      show({ id: 'payment', reduced: true });
      await pause(1000);
      await capture('reduced-a');
      await pause(600);
      await capture('reduced-b');
      for (let visit = 1; visit <= 2; visit++) {
        show(null);
        await pause(300);
        show({ id: 'payment' });
        for (let tick = 0; tick < 60 && completions.current < visit; tick++) await pause(100);
        if (completions.current !== visit) throw new Error('Missing payment completion ' + visit);
        await capture('visit-' + visit);
      }
      show({ id: 'pulse', loop: true });
      await pause(1600);
      states.length = 0;
      await send('background');
      // A cold Settings launch can take seconds before iOS even reports inactive.
      for (let tick = 0; tick < 600; tick++) {
        if (states.includes('background') && states.at(-1) === 'active') break;
        await pause(100);
      }
      if (!states.includes('background') || states.at(-1) !== 'active') {
        throw new Error('Unexpected app states ' + states);
      }
      await pause(750);
      for (let i = 0; i < 4; i++) {
        await capture('resume-' + i);
        await pause(260);
      }
      await send('done', states.join(','));
      setStatus('Playback checks passed');
    }
    run().catch(error => {
      setStatus(String(error));
      send('failed', String(error)).catch(console.error);
    });
    return () => subscription.remove();
  }, []);

  const source = stage && sources[stage.id];
  return <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
    {source && stage && <View ref={view} collapsable={false}
      style={{ width: source.w * 2, height: source.h * 2, backgroundColor: 'white' }}>
      <LottieView key={stage.id} source={source} style={{ width: '100%', height: '100%' }}
        loop={!!stage.loop} autoPlay={!stage.reduced && stage.frame === undefined}
        progress={stage.reduced ? (source.op - 1) / source.op : (stage.frame ?? 0) / source.op}
        onAnimationFinish={cancelled => { if (!cancelled) completions.current++; }}
        onAnimationFailure={reason => { send('failed', reason).catch(console.error); }}/>
    </View>}
    <Text>{status}</Text>
  </View>;
}
registerRootComponent(Playback);
