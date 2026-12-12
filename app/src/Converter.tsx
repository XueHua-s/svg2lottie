import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, CircleCheck, CircleDot, Copy, Download, Eye, LoaderCircle, LockKeyhole, Rocket } from 'lucide-react';
import rocket from '../../fixtures/rocket.svg?raw';
import spinner from '../../fixtures/spinner.svg?raw';
import checkmark from '../../fixtures/checkmark.svg?raw';
import pulse from '../../fixtures/pulse.svg?raw';
import { useConversion } from './useConversion';
import { Editor } from './Editor';
import { Player } from './Player';

const examples = [
  { svg: rocket, name: 'Rocket', zhName: '火箭', Icon: Rocket },
  { svg: spinner, name: 'Spinner', zhName: '加载', Icon: LoaderCircle },
  { svg: checkmark, name: 'Checkmark', zhName: '勾选', Icon: CircleCheck },
  { svg: pulse, name: 'Pulse', zhName: '脉冲', Icon: CircleDot },
];

function message(error: string, zh: boolean) {
  const hints: Record<string, [string, string]> = {
    empty: ['No paths to display. Outline text and expand <use> elements.', '没有可显示的路径。请将文字转曲，展开 <use> 引用。'],
    failed: ['Cannot load the converter. Check your connection and retry.', '无法加载转换器。请检查网络并重试。'],
    size: ['The editor accepts up to 1 MiB of SVG.', '编辑器最多支持 1 MiB 的 SVG。'],
    large: ['The animation exceeds the 8 MiB preview limit.', '动画超过 8 MiB 预览限制。'],
    timeout: ['Conversion timed out. Simplify the SVG and retry.', '转换超时。请简化 SVG 后重试。'],
    preview: ['The player could not display this animation.', '播放器无法显示此动画。'],
  };
  return Object.hasOwn(hints, error) ? hints[error]?.[zh ? 1 : 0] : error;
}

export default function Converter({ zh }: { zh: boolean }) {
  const [svg, setSvg] = useState(rocket);
  const [name, setName] = useState('rocket.svg');
  const [fps, setFps] = useState(60);
  const [retry, setRetry] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [copyState, setCopy] = useState<'done' | 'error' | null>(null);
  const revision = useRef(0);
  // Read a named example only on first load. Hash changes must not erase edits.
  useEffect(() => {
    const sample = examples.find(item => '#' + item.name.toLowerCase() === location.hash);
    if (sample && revision.current === 0) {
      setSvg(sample.svg);
      setName(sample.name.toLowerCase() + '.svg');
    }
  }, []);
  const result = useConversion(svg, fps, retry);
  const rendered = result && 'json' in result ? result : null;
  const error = displayed === 'failed' ? 'preview' : result && 'error' in result ? result.error : null;
  const ready = !!rendered && displayed === rendered.json;
  const playerError = useCallback(() => setDisplayed('failed'), []);
  const reset = () => {
    revision.current++;
    setDisplayed('');
    setCopy(null);
    setRetry(value => value + 1);
  };
  function edit(source: string, filename = 'animation.svg') {
    reset();
    setName(filename);
    setSvg(source);
  }

  function download() {
    if (!ready) return;
    const url = URL.createObjectURL(new Blob([rendered.json], { type: 'application/json' }));
    const link = document.createElement('a');
    link.download = name.replace(/\.svg$/i, '') + '.json';
    link.href = url;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  async function copy() {
    if (!ready) return;
    const current = revision.current;
    try {
      await navigator.clipboard.writeText(rendered.json);
      if (current === revision.current) setCopy('done');
    } catch {
      if (current === revision.current) setCopy('error');
    }
    setTimeout(() => { if (current === revision.current) setCopy(null); }, 2400);
  }
  const label = !svg.trim() ? (zh ? '请输入 SVG' : 'Add SVG to begin')
    : error ? (zh ? '转换失败' : 'Conversion failed')
    : ready ? (zh ? '转换成功' : 'Converted') : (zh ? '转换中…' : 'Converting…');
  return <section className="converter" aria-label={zh ? '转换器' : 'Converter'}>
    <div className="examples">
      <strong>{zh ? '示例' : 'Examples'}</strong>
      {examples.map(({ svg: sample, name: title, zhName, Icon }) =>
        <button key={title} onClick={() => edit(sample, title.toLowerCase() + '.svg')} aria-pressed={sample === svg}>
          <Icon/>{zh ? zhName : title}
        </button>)}
    </div>
    <div className="workspace">
      <Editor zh={zh} source={svg} edit={edit} revision={revision}/>
      <section className="panel output">
        <div className="toolbar">
          <h2><Eye/>{zh ? 'Lottie 预览' : 'Lottie preview'}</h2>
          <select aria-label={zh ? '帧率' : 'Frame rate'} value={fps}
            onChange={e => { reset(); setFps(Number(e.target.value)); }}>
            {[24, 25, 30, 48, 50, 60, 120].map(f => <option value={f} key={f}>{f} FPS</option>)}
          </select>
        </div>
        {rendered && !error ? <Player zh={zh} json={rendered.json} fps={fps} frames={rendered.frames}
          onReady={setDisplayed} onFailure={playerError}/> :
          <div className="stage empty">
            {error ? <><p role="alert">{message(error, zh)}</p>
              <button className="outlined" onClick={reset}>{zh ? '重试' : 'Retry'}</button></> : label}
          </div>}
      </section>
    </div>
    <div className="actions">
      <div className="metadata" role="status">
        <span className={ready ? 'good' : error ? 'bad' : ''}>{ready && <Check/>}{label}</span>
        {ready && <span>{rendered.frames} {zh ? '帧' : 'frames'} · {(rendered.size / 1000).toFixed(1)} KB</span>}
      </div>
      <div className="buttons">
        <button className="action outlined" disabled={!ready} onClick={copy}>
          {copyState === 'done' ? <Check/> : <Copy/>}{copyState === 'done' ? (zh ? '已复制' : 'Copied') : (zh ? '复制 JSON' : 'Copy JSON')}
        </button>
        <button className="action primary" disabled={!ready} onClick={download}>
          <Download/>{zh ? '下载 JSON' : 'Download JSON'}
        </button>
      </div>
    </div>
    {copyState === 'error' && <p role="alert">{zh ? '剪贴板不可用，请下载文件。' : 'Clipboard unavailable. Download the file instead.'}</p>}
    <p className="privacy"><LockKeyhole/>{zh ? '转换在本机完成，SVG 文件不会上传。' : 'Local conversion. Your SVG stays on this device.'}</p>
  </section>;
}
