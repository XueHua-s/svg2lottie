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

function updateReadout(
  range: HTMLInputElement | null,
  clock: HTMLSpanElement | null,
  frame: number,
  fps: number,
  totalLabel: string,
) {
  if (range) range.value = String(frame);
  if (clock) clock.textContent = (frame / fps).toFixed(2) + ' / ' + totalLabel;
}

/** Only pass the compiler's JSON to the player. The source stays in the editor. */
export function Player({ zh, json, frames, fps, onReady, onFailure }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const item = useRef<AnimationItem | null>(null);
  const range = useRef<HTMLInputElement>(null);
  const clock = useRef<HTMLSpanElement>(null);
  const [playing, play] = useState(false);
  const [dark, setDark] = useState(false);

  const maxFrame = Math.max(0, frames - 1);
  const totalLabel = (frames / fps).toFixed(2) + 's';

  useEffect(() => {
    let active = true;
    let deadline: number;
    let lastFrame = 0;
    play(false);
    updateReadout(range.current, clock.current, 0, fps, totalLabel);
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
        if (!active) return;
        const next = Math.max(0, Math.min(maxFrame, Math.floor(player.currentFrame)));
        if (next === lastFrame) return;
        lastFrame = next;
        updateReadout(range.current, clock.current, next, fps, totalLabel);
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
  }, [frames, fps, json, maxFrame, totalLabel, onReady, onFailure]);

  function pauseAt(next: number) {
    const clamped = Math.max(0, Math.min(maxFrame, Math.floor(next)));
    item.current?.goToAndStop(clamped, true);
    updateReadout(range.current, clock.current, clamped, fps, totalLabel);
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
      <input ref={range} type="range" aria-label={zh ? '帧' : 'Frame'} min={0} max={maxFrame} defaultValue={0}
        disabled={frames <= 1} onChange={event => pauseAt(event.currentTarget.valueAsNumber)}/>
      <span ref={clock}>0.00 / {totalLabel}</span>
    </div>
  </>;
}
