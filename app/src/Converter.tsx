import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, CircleCheck, CircleDot, Copy, Download, Eye, LoaderCircle, LockKeyhole, Rocket } from 'lucide-react';
import { describeWarnings } from '../../shared/warnings';
import { sources } from './gallery/sources';
import type { ConverterCopy, Lang } from './i18n';
import { useConversion } from './useConversion';
import { Editor } from './Editor';
import { Player } from './Player';

const { rocket, spinner, checkmark, pulse } = sources;
const quickExamples = [
  { id: 'rocket', svg: rocket, Icon: Rocket },
  { id: 'spinner', svg: spinner, Icon: LoaderCircle },
  { id: 'checkmark', svg: checkmark, Icon: CircleCheck },
  { id: 'pulse', svg: pulse, Icon: CircleDot },
] as const;

function errorMessage(error: string, copy: ConverterCopy) {
  return Object.hasOwn(copy.errors, error)
    ? copy.errors[error as keyof ConverterCopy['errors']]
    : error;
}

interface Props {
  lang: Lang;
  copy: ConverterCopy;
  galleryUrl: string;
}

export default function Converter({ lang, copy, galleryUrl }: Props) {
  const [svg, setSvg] = useState(rocket);
  const [name, setName] = useState('rocket.svg');
  const [fps, setFps] = useState(60);
  const [retry, setRetry] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [copyState, setCopy] = useState<'done' | 'error' | null>(null);
  const revision = useRef(0);
  // Read a named example only on first load. Hash changes must not erase edits.
  useEffect(() => {
    const sample = Object.entries(sources).find(([id]) => '#' + id === location.hash);
    if (sample && revision.current === 0) {
      setSvg(sample[1]);
      setName(sample[0] + '.svg');
    }
  }, []);
  const result = useConversion(svg, fps, retry);
  const rendered = result && 'json' in result ? result : null;
  const omissions = result && ('json' in result ? result : result.omissions);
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
  async function copyJson() {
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
  const label = !svg.trim() ? copy.statusEmpty
    : error ? copy.statusError
    : ready ? copy.statusReady : copy.statusWorking;
  return <section className="converter" aria-label={copy.regionLabel}>
    <div className="examples">
      <strong>{copy.examplesLabel}</strong>
      {quickExamples.map(({ id, svg: sample, Icon }) =>
        <button key={id} onClick={() => edit(sample, id + '.svg')} aria-pressed={sample === svg}>
          <Icon/>{copy.quickNames[id]}
        </button>)}
      <a className="browse" href={galleryUrl}>{copy.galleryLink} →</a>
    </div>
    <div className="workspace">
      <Editor copy={copy.editor} source={svg} edit={edit} revision={revision}/>
      <section className="panel output">
        <div className="toolbar">
          <h2><Eye/>{copy.previewHeading}</h2>
          <select aria-label={copy.fpsLabel} value={fps}
            onChange={e => { reset(); setFps(Number(e.target.value)); }}>
            {[24, 25, 30, 48, 50, 60, 120].map(f => <option value={f} key={f}>{f} FPS</option>)}
          </select>
        </div>
        {rendered && !error ? <Player copy={copy.player} json={rendered.json} fps={fps} frames={rendered.frames}
          onReady={setDisplayed} onFailure={playerError}/> :
          <div className="stage empty">
            {error ? <><p role="alert">{errorMessage(error, copy)}</p>
              <button className="outlined" onClick={reset}>{copy.retry}</button></> : label}
          </div>}
      </section>
    </div>
    {omissions && omissions.warnings.length > 0 && <div className="omissions" role="status">
      <p>{describeWarnings(omissions, lang)}</p>
      {omissions.warnings.length > 1 && <details>
        <summary>{copy.viewSkipped}</summary>
        <ul>{omissions.warnings.map(({ element, line, column }, index) =>
          <li key={index}><code>{'<' + element + '>'}</code>
            {copy.locationFormat.replace('{line}', String(line)).replace('{column}', String(column))}</li>)}</ul>
        {omissions.omittedWarnings > 0 && <p>{copy.moreOmitted.replace('{count}', String(omissions.omittedWarnings))}</p>}
      </details>}
    </div>}
    <div className="actions">
      <div className="metadata" role="status">
        <span className={ready ? 'good' : error ? 'bad' : ''}>{ready && <Check/>}{label}</span>
        {ready && <span>{rendered.frames} {copy.framesUnit} · {(rendered.size / 1000).toFixed(1)} KB</span>}
      </div>
      <div className="buttons">
        <button className="action outlined" disabled={!ready} onClick={copyJson}>
          {copyState === 'done' ? <Check/> : <Copy/>}{copyState === 'done' ? copy.copied : copy.copyJson}
        </button>
        <button className="action primary" disabled={!ready} onClick={download}>
          <Download/>{copy.downloadJson}
        </button>
      </div>
    </div>
    {copyState === 'error' && <p role="alert">{copy.clipboardError}</p>}
    <p className="privacy"><LockKeyhole/>{copy.privacy}</p>
  </section>;
}
