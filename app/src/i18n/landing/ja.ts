import type { LandingCopy } from '../types';

export const jaLanding: LandingCopy = {
  comparisonHeading: 'Lottie JSON を手編集せず、SVG + CSS キーフレームからコンパイルする理由',
  comparisonLead: '開発者も AI コーディングエージェントも読みやすく変更できる SVG ファイルにソースを保ち、Rust + WebAssembly で決定論的な Lottie v5 JSON をローカル生成します。',
  columns: ['比較項目', 'svg2lottie（SVG + CSS）', '生の Lottie JSON', 'After Effects + Bodymovin'],
  rows: [
    {
      topic: 'AI エージェントによる編集',
      svg2lottie: '高い信頼性：整理された SVG 図形と CSS @keyframes を編集し、決定論的に再コンパイルできます。',
      rawJson: '壊れやすい：深くネストした数値キーフレームやベジェ接線はモデルが誤生成しやすいです。',
      afterEffects: 'バイナリの .aep プロジェクトはテキスト型コーディングエージェントで直接編集できません。',
    },
    {
      topic: 'Git 差分とレビュー',
      svg2lottie: '小さく可読性の高い差分（例：CSS の 650ms を 900ms に変更）。',
      rawJson: '巨大な数値 JSON の差分になり、目視レビューや手修正が困難です。',
      afterEffects: '不透明なプロジェクトファイルと再書き出しされた JSON 全体。',
    },
    {
      topic: 'ビルドとプライバシー',
      svg2lottie: 'Node.js 22+ またはブラウザの Web Worker 上で Rust + WebAssembly をローカル実行。アップロード不要。',
      rawJson: 'コンパイラ不要だが、尺を変えるたびにフレーム番号とイージングを手計算する必要があります。',
      afterEffects: 'デスクトップの Creative Cloud ライセンスと手動のプラグイン書き出しが必要です。',
    },
    {
      topic: '対応プレーヤー',
      svg2lottie: 'lottie-web・lottie-react-native・Expo・lottie-android・lottie-ios 向け標準 Lottie v5 JSON（モバイルに WASM 不要）。',
      rawJson: '仕様通りに手書きすれば標準 Lottie JSON ですが、各プレーヤー互換性の維持は手動です。',
      afterEffects: 'CSS アニメーション外の高度なモーションを含む幅広い Lottie 機能。',
    },
    {
      topic: '向いている用途',
      svg2lottie: 'ローダー、チェックマーク、状態パルス、アイコン、対応サブセット内の UI マイクロインタラクション。',
      rawJson: '元のソースファイルがない場合の単発パッチ。',
      afterEffects: '複雑なキャラクターリグ、パスモーフィング、マスク、グラデーション、映像級の演出。',
    },
  ],
  workflowHeading: 'AI コーディングエージェント向けアニメーションワークフロー',
  workflowLead: 'Claude・Codex・Cursor などのエージェントに生の Lottie JSON を書かせる代わりに、編集可能な SVG + CSS ソースを保守させましょう。',
  steps: [
    {
      title: '1. SVG と CSS @keyframes を編集',
      body: '図形、色、時間、遅延、cubic-bezier イージングを通常の .svg ファイル内の <style> ブロックに記述します。',
    },
    {
      title: '2. ローカルで決定論的にコンパイル',
      body: 'このブラウザ変換器、ターミナルの npx svg2lottie（0.3.0 以降）、または Node.js 22+ / Vite ESM API でコンパイルします。',
    },
    {
      title: '3. 静的 Lottie JSON を配信',
      body: '生成した JSON を lottie-web・lottie-react-native・lottie-android・lottie-ios へ直接渡せます。モバイル実行時に WebAssembly は不要です。',
    },
  ],
  skillLabel: 'オプションのエージェントスキル',
  readSkill: 'SKILL.md を読む',
  supportMatrix: '対応マトリクス',
  faqHeading: 'よくある質問',
  faq: [
    {
      q: 'svg2lottie はどのように CSS @keyframes を Lottie JSON に変換しますか？',
      a: 'WebAssembly にコンパイルされた Rust コアが対応サブセットの SVG 図形と埋め込み CSS @keyframes を解析し、スタイルと変換をタイムラインに展開したうえで指定 FPS の transform・opacity・stroke-dashoffset トラックを投影し、コンパクトな Lottie v5 JSON をローカル出力します。',
    },
    {
      q: 'なぜ AI エージェントには生の Lottie JSON ではなく SVG + CSS を編集させるべきですか？',
      a: '生の Lottie JSON はパス座標・キーフレーム・接線ハンドルが密集した数値配列であり、LLM が無効なタイミングやキー順序を生成しがちです。SVG + CSS なら変更が小さくレビュー可能で、キーフレーム計算は svg2lottie が正確に行います。',
    },
    {
      q: 'React Native や Expo ではどう使いますか？',
      a: 'Node.js 22+ の開発依存として svg2lottie を導入し、Metro がバンドルする前に SVG を静的 JSON へコンパイルして lottie-react-native で再生します。モバイルアプリ内で WebAssembly は実行されません。0.1.x からの移行時は 0.2.0 以降で再コンパイルし、Android 再生のためキー順序を保持してください。',
    },
    {
      q: 'コマンドラインツール（CLI）はありますか？',
      a: 'はい。svg2lottie（0.3.0 以降）は Node.js・Vite ESM API に加え、依存ゼロの Node.js 22+ CLI を同梱しています。npx svg2lottie <input.svg|-> [-o output.json] [--fps 60] [--diagnostics] [--strict] でファイルや標準入力から変換でき、スキップ警告は stderr に出力されます。',
    },
    {
      q: '対応する SVG・CSS 機能とスキップされる要素の確認方法は？',
      a: 'パス、基本図形（rect・circle・ellipse・line・polyline・polygon）、単色塗り・線、transform、opacity、stroke-dashoffset キーフレームに対応しています。テキスト、<use> 参照、グラデーション、フィルター、マスク、SMIL、パス変形は変換されません。compileWithDiagnostics(svg, fps) で最大 32 件のスキップ要素と 1 始まりの行列位置を取得できます。',
    },
    {
      q: 'CSS の infinite アニメーションが有限フレーム数になるのはなぜですか？',
      a: 'Lottie JSON コンポジションには有限の開始・終了フレーム（ip と op）が必要なため、svg2lottie は infinite アニメーションを 1 周期（最大 120,000 フレーム・1 トラック 20,000 キー）に投影します。繰り返し再生するには各 Lottie プレーヤーで loop を有効にしてください。',
    },
    {
      q: 'svg2lottie は .lottie（DotLottie）アーカイブを出力できますか？',
      a: 'いいえ。svg2lottie はコンパクトな Lottie v5 JSON 文字列のみを出力します。DotLottie パッケージャーやブラウザ DOM レンダラーは含まれていないため、必要に応じて生成後の JSON を別途パッケージ化してください。',
    },
    {
      q: 'SVG ファイルはサーバーにアップロードされますか？',
      a: 'いいえ。オンライン変換器は厳格な同一オリジン CSP のもと、ブラウザ内の Web Worker で Rust + WebAssembly コンパイラをローカル実行します（入力 1 MiB・プレビュー 8 MiB・タイムアウト 15 秒）。SVG も生成 JSON も端末外へ送信されません。',
    },
  ],
};
