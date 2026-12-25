import { useEffect, useMemo, useRef, useState } from 'react';
import { CodeXml, Upload, X } from 'lucide-react';
import type { ConverterCopy } from './i18n';
import { maxBytes } from './useConversion';

interface Props {
  copy: ConverterCopy['editor'];
  source: string;
  edit: (svg: string, name?: string) => void;
  revision: React.RefObject<number>;
}

// Keep highlighted tokens as plain React text. Never turn pasted SVG into a DOM tree.
function colorize(source: string) {
  return source.split(/(<\/?[\w:-]+|"[^"\n]*"|'[^'\n]*'|\b[\w:-]+(?==)|#[a-f0-9]{3,8}\b|@keyframes)/gi)
    .map((word, i) => {
      if (i % 2 === 0) return word;
      const group = word.startsWith('<') || word.startsWith('@') ? 'tag' : /^["'#]/.test(word) ? 'literal' : 'attribute';
      return <span key={i} className={group}>{word}</span>;
    });
}

export function Editor({ copy, source, edit, revision }: Props) {
  const input = useRef<HTMLInputElement>(null);
  const numbers = useRef<HTMLPreElement>(null);
  const highlight = useRef<HTMLPreElement>(null);
  const [notice, setNotice] = useState('');
  const [drag, setDrag] = useState(false);
  const lines = source.split('\n').length;
  const tooLong = source.length > 20000 || lines > 800;
  const colored = useMemo(() => tooLong ? null : colorize(source), [tooLong, source]);
  useEffect(() => { setNotice(''); }, [source]);
  async function read(file?: File) {
    if (!file) return;
    const version = ++revision.current;
    if (!/\.svg$/i.test(file.name) || file.size > maxBytes) {
      setNotice(copy.invalidFile);
      return;
    }
    try {
      const text = await file.text();
      if (version !== revision.current) return;
      setNotice('');
      edit(text, file.name);
    } catch {
      if (version === revision.current) setNotice(copy.readError);
    }
  }
  return <section className={'panel editor' + (drag ? ' dragging' : '')}
    onDragOver={event => { event.preventDefault(); setDrag(true); }}
    onDragLeave={event => { if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) setDrag(false); }}
    onDrop={event => { event.preventDefault(); setDrag(false); void read(event.dataTransfer.files[0]); }}>
    <div className="toolbar">
      <h2><CodeXml/> {copy.heading}</h2>
      <input ref={input} type="file" hidden accept=".svg,image/svg+xml" onChange={event => {
        void read(event.target.files?.[0]);
        event.target.value = '';
      }}/>
      <button className="outlined" onClick={() => input.current?.click()}><Upload/>{copy.importSvg}</button>
    </div>
    <div className="code" data-nosnippet>
      {!tooLong && <pre className="numbers" aria-hidden="true" ref={numbers}>
        {Array.from({ length: lines }, (_, i) => i + 1).join('\n')}
      </pre>}
      <div className="typing">
      {colored && <pre aria-hidden="true" ref={highlight} className="highlight">{colored}{'\n'}</pre>}
      <textarea className={colored && source ? 'overlay' : ''} spellCheck={false} autoCapitalize="off" autoCorrect="off" wrap="off"
        aria-label={copy.ariaLabel} value={source}
        placeholder={copy.placeholder}
        onScroll={({ currentTarget }) => {
          if (numbers.current) numbers.current.scrollTop = currentTarget.scrollTop;
          highlight.current?.scrollTo(currentTarget.scrollLeft, currentTarget.scrollTop);
        }}
        onChange={event => { setNotice(''); edit(event.target.value); }}/>
      </div>
      {drag && <div className="drop">{copy.dropOverlay}</div>}
    </div>
    <div className="editorFoot">
      {notice ? <span role="alert">{notice}</span> : <span>{copy.dropHint}</span>}
      <button className="textButton" disabled={!source && !notice} onClick={() => { setNotice(''); edit(''); }}>
        <X/>{copy.clear}
      </button>
    </div>
  </section>;
}
