import { useEffect, useRef, useState } from 'react';
import { Moon, Sun, Pause, Play, RotateCcw } from 'lucide-react';
import type { AnimationItem } from 'lottie-web';

interface Props {
  zh: boolean;
  json: string;
  frames: number;
  fps: number;
  onReady: (json: string) => void;
  onFailure: () => void;
}

/** Only pass the compiler's JSON to the player. The source stays in the editor. */
export function Player({ zh, json, frames, fps, onReady, onFailure }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const item = useRef<AnimationItem | null>(null);
  const [playing, play] = useState(false);
  const [frame, seek] = useState(0);
  const [dark, setDark] = useState(false);
  useEffect(() => {
    let active = true;
    let deadline: number;
    const fail = () => {
      if (active) onFailure();
    };
    async function show() {
      const { default: lottie } = await import('lottie-web/build/player/lottie_light');
      if (!active || !host.current) return;
      const player = lottie.loadAnimation({
        container: host.current, animationData: JSON.parse(json), renderer: 'svg', autoplay: false, loop: true,
      });
      item.current = player;
      let loaded = false;
      function ready() {
        if (!active || loaded) return;
        loaded = true;
        clearTimeout(deadline);
        onReady(json);
        if (frames > 1 && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
          player.play();
          play(true);
        }
      }
      player.addEventListener('enterFrame', () => {
        if (active) seek(Math.min(frames - 1, Math.floor(player.currentFrame)));
      });
      player.addEventListener('error', fail);
      player.addEventListener('data_failed', fail);
      player.addEventListener('DOMLoaded', ready);
      deadline = window.setTimeout(fail, 5000);
      if (player.isLoaded) ready();
    }
    void show().catch(fail);
    return () => {
      active = false;
      clearTimeout(deadline);
      item.current?.destroy();
      item.current = null;
    };
  }, [frames, json, onReady, onFailure]);

  function pauseAt(next: number) {
    item.current?.goToAndStop(next, true);
    seek(next);
    play(false);
  }
  function toggle() {
    if (playing) item.current?.pause();
    else item.current?.play();
    play(!playing);
  }
  return <>
    <div className={'stage' + (dark ? ' dark' : '')}>
      <div className="art" ref={host} role="img" aria-label={zh ? '生成的 Lottie 动画' : 'Rendered Lottie animation'} />
      <button className="square shade" aria-label={zh ? '切换预览背景' : 'Toggle background'}
        aria-pressed={dark} onClick={() => setDark(!dark)}>{dark ? <Sun/> : <Moon/>}</button>
    </div>
    <div className="transport">
      <button className="circle" onClick={toggle} disabled={frames <= 1}
        aria-label={playing ? (zh ? '暂停' : 'Pause') : (zh ? '播放' : 'Play')}>
        {playing ? <Pause fill="currentColor"/> : <Play fill="currentColor"/>}
      </button>
      <button className="square" onClick={() => pauseAt(0)} aria-label={zh ? '回到首帧' : 'Go to first frame'}><RotateCcw/></button>
      <input type="range" aria-label={zh ? '帧' : 'Frame'} min={0} max={frames - 1} value={frame}
        disabled={frames <= 1} onChange={event => pauseAt(event.currentTarget.valueAsNumber)}/>
      <span>{(frame / fps).toFixed(2)} / {(frames / fps).toFixed(2)}s</span>
    </div>
  </>;
}
