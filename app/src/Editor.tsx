import { useEffect, useMemo, useRef, useState } from 'react';
import { CodeXml, Upload, X } from 'lucide-react';
import { maxBytes } from './useConversion';

interface Props {
  zh: boolean;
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

export function Editor({ zh, source, edit, revision }: Props) {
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
      setNotice(zh ? '请选择不超过 1 MiB 的 SVG 文件。' : 'Choose an SVG file up to 1 MiB.');
      return;
    }
    try {
      const text = await file.text();
      if (version !== revision.current) return;
      setNotice('');
      edit(text, file.name);
    } catch {
      if (version === revision.current) setNotice(zh ? '无法读取文件。' : 'Could not read file.');
    }
  }
  return <section className={'panel editor' + (drag ? ' dragging' : '')}
    onDragOver={event => { event.preventDefault(); setDrag(true); }}
    onDragLeave={event => { if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) setDrag(false); }}
    onDrop={event => { event.preventDefault(); setDrag(false); void read(event.dataTransfer.files[0]); }}>
    <div className="toolbar">
      <h2><CodeXml/> {zh ? 'SVG 源码' : 'SVG source'}</h2>
      <input ref={input} type="file" hidden accept=".svg,image/svg+xml" onChange={event => {
        void read(event.target.files?.[0]);
        event.target.value = '';
      }}/>
      <button className="outlined" onClick={() => input.current?.click()}><Upload/>{zh ? '导入 SVG' : 'Import SVG'}</button>
    </div>
    <div className="code" data-nosnippet>
      {!tooLong && <pre className="numbers" aria-hidden="true" ref={numbers}>
        {Array.from({ length: lines }, (_, i) => i + 1).join('\n')}
      </pre>}
      <div className="typing">
      {colored && <pre aria-hidden="true" ref={highlight} className="highlight">{colored}{'\n'}</pre>}
      <textarea className={colored && source ? 'overlay' : ''} spellCheck={false} autoCapitalize="off" autoCorrect="off" wrap="off"
        aria-label={zh ? 'SVG 源码' : 'SVG source'} value={source}
        placeholder={zh ? '粘贴 SVG 代码或拖入文件…' : 'Paste SVG markup or drop a file…'}
        onScroll={({ currentTarget }) => {
          if (numbers.current) numbers.current.scrollTop = currentTarget.scrollTop;
          highlight.current?.scrollTo(currentTarget.scrollLeft, currentTarget.scrollTop);
        }}
        onChange={event => { setNotice(''); edit(event.target.value); }}/>
      </div>
      {drag && <div className="drop">{zh ? '拖入 SVG 文件' : 'Drop SVG here'}</div>}
    </div>
    <div className="editorFoot">
      {notice ? <span role="alert">{notice}</span> : <span>{zh ? '可拖入 SVG 文件 · 最大 1 MiB' : 'Drop an SVG here · 1 MiB max'}</span>}
      <button className="textButton" disabled={!source && !notice} onClick={() => { setNotice(''); edit(''); }}>
        <X/>{zh ? '清空' : 'Clear'}
      </button>
    </div>
  </section>;
}
