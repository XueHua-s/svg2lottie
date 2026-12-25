import type { LandingCopy } from '../types';

export const koLanding: LandingCopy = {
  comparisonHeading: 'Lottie JSON을 직접 편집하지 않고 SVG + CSS 키프레임으로 컴파일하는 이유',
  comparisonLead: '개발자와 AI 코딩 에이전트 모두가 쉽게 읽고 수정할 수 있는 SVG 소스를 유지하고, Rust + WebAssembly로 로컬에서 결정론적 Lottie v5 JSON을 컴파일하세요.',
  columns: ['비교 기준', 'svg2lottie (SVG + CSS)', '원시 Lottie JSON', 'After Effects + Bodymovin'],
  rows: [
    {
      topic: 'AI 코딩 에이전트 편집',
      svg2lottie: '안정적: 깔끔한 SVG 도형과 CSS @keyframes를 수정한 뒤 결정론적으로 다시 컴파일합니다.',
      rawJson: '취약함: 중첩된 숫자 키프레임 배열과 베지어 탄젠트는 모델이 잘못 생성하거나 망가뜨리기 쉽습니다.',
      afterEffects: '바이너리 .aep 프로젝트 파일은 텍스트 기반 코딩 에이전트가 직접 편집할 수 없습니다.',
    },
    {
      topic: 'Git diff 및 코드 리뷰',
      svg2lottie: '작고 읽기 쉬운 diff(예: CSS에서 650ms를 900ms로 변경).',
      rawJson: '수작업 리뷰나 미세 조정이 어려운 방대한 숫자 JSON diff.',
      afterEffects: '불투명한 프로젝트 파일과 매번 새로 내보내는 전체 JSON.',
    },
    {
      topic: '빌드 및 개인정보 보호',
      svg2lottie: 'Node.js 22+ 또는 브라우저 Web Worker에서 Rust + WebAssembly 로컬 실행. 서버 업로드 없음.',
      rawJson: '컴파일러는 없지만 타이밍을 바꿀 때마다 프레임과 이징을 직접 계산해야 합니다.',
      afterEffects: '데스크톱 Creative Cloud 라이선스와 수동 플러그인 내보내기 단계가 필요합니다.',
    },
    {
      topic: '대상 플레이어',
      svg2lottie: 'lottie-web, lottie-react-native, Expo, lottie-android, lottie-ios용 표준 Lottie v5 JSON(모바일 번들에 WASM 미포함).',
      rawJson: '각 플레이어에 맞게 직접 작성하면 표준 Lottie JSON이지만 호환성 관리가 번거롭습니다.',
      afterEffects: 'CSS 애니메이션 범위를 넘는 고급 모션까지 폭넓은 Lottie 기능 지원.',
    },
    {
      topic: '가장 적합한 용도',
      svg2lottie: '스피너, 체크마크, 상태 펄스, 아이콘 및 지원 하위 집합 내 UI 마이크로 인터랙션.',
      rawJson: '원본 소스 파일이 없을 때의 일회성 수정.',
      afterEffects: '복잡한 캐릭터 리깅, 패스 모핑, 마스크, 그라디언트 및 영상급 장면.',
    },
  ],
  workflowHeading: 'AI 코딩 에이전트 애니메이션 워크플로우를 위해 설계됨',
  workflowLead: 'Claude, Codex, Cursor 같은 에이전트에게 원시 Lottie JSON을 처음부터 작성하게 하지 말고, 편집 가능한 SVG + CSS 소스를 맡기세요.',
  steps: [
    {
      title: '1. SVG 및 CSS @keyframes 편집',
      body: '도형, 색상, 재생 시간, 지연, cubic-bezier 곡선을 일반 .svg 파일의 내장 <style> 블록에 유지합니다.',
    },
    {
      title: '2. 로컬에서 결정론적 컴파일',
      body: '이 브라우저 변환기, 터미널의 npx svg2lottie(0.3.0+) 또는 Node.js 22+ / Vite ESM API로 컴파일합니다.',
    },
    {
      title: '3. 정적 Lottie JSON 배포',
      body: '생성된 JSON을 lottie-web, lottie-react-native, lottie-android 또는 lottie-ios에 바로 전달하세요. 모바일 런타임에는 WebAssembly가 필요 없습니다.',
    },
  ],
  skillLabel: '선택적 에이전트 스킬',
  readSkill: 'SKILL.md 보기',
  supportMatrix: '지원 매트릭스',
  faqHeading: '자주 묻는 질문',
  faq: [
    {
      q: 'svg2lottie는 CSS @keyframes를 어떻게 Lottie JSON으로 변환하나요?',
      a: 'WebAssembly로 컴파일된 Rust 코어가 지원 하위 집합의 SVG 도형과 내장 CSS @keyframes를 해석해 스타일과 변환을 타임라인으로 정리한 뒤, 선택한 FPS에 맞춰 transform, opacity, stroke-dashoffset 트랙을 투영해 간결한 Lottie v5 JSON을 로컬로 생성합니다.',
    },
    {
      q: '왜 AI 코딩 에이전트가 원시 Lottie JSON 대신 SVG + CSS를 편집해야 하나요?',
      a: '원시 Lottie JSON은 패스, 키프레임, 이징 핸들이 촘촘한 중첩 숫자 객체로 표현되어 LLM이 잘못된 타이밍이나 필드 순서를 환각으로 만들어내기 쉽습니다. SVG + CSS 소스를 유지하면 변경 폭이 작고 검토가 쉬우며 정확한 키프레임은 svg2lottie가 생성합니다.',
    },
    {
      q: 'React Native와 Expo에서는 어떻게 사용하나요?',
      a: 'Node.js 22+ 개발 의존성으로 svg2lottie를 설치해 Metro 번들링 전에 SVG를 정적 Lottie JSON으로 컴파일하고 lottie-react-native로 불러옵니다. 모바일 앱 안에서는 WebAssembly가 실행되지 않습니다. 0.1.x에서 업그레이드할 때는 0.2.0 이상으로 다시 컴파일하고 Android 호환을 위해 키 순서를 유지하세요.',
    },
    {
      q: '명령줄 인터페이스(CLI)가 있나요?',
      a: '네. svg2lottie(0.3.0 이상)는 Node.js 및 Vite ESM API와 함께 의존성 없는 Node.js 22+ CLI를 포함합니다. npx svg2lottie <input.svg|-> [-o output.json] [--fps 60] [--diagnostics] [--strict]로 파일이나 표준 입력을 컴파일할 수 있으며, 건너뛴 요소 경고는 stderr로 출력됩니다.',
    },
    {
      q: '어떤 SVG 및 CSS 기능이 지원되거나 건너뛰어지나요?',
      a: '패스, 기본 도형(rect, circle, ellipse, line, polyline, polygon), 단색 채우기 및 선, transform, opacity, stroke-dashoffset 키프레임을 지원합니다. 텍스트, <use> 참조, 그라디언트, 필터, 마스크, SMIL, 패스 모핑은 변환되지 않습니다. compileWithDiagnostics(svg, fps)로 최대 32개의 건너뛴 요소와 1부터 시작하는 행/열 위치를 확인할 수 있습니다.',
    },
    {
      q: 'CSS infinite 애니메이션이 유한한 프레임 수로 출력되는 이유는 무엇인가요?',
      a: 'Lottie JSON 컴포지션은 유한한 시작/종료 프레임(ip, op)이 필요하므로 svg2lottie는 infinite 애니메이션을 하나의 완결된 주기(최대 120,000프레임, 트랙당 20,000개 투영 키)로 계산합니다. 반복 재생하려면 플레이어에서 loop 옵션을 켜세요.',
    },
    {
      q: 'svg2lottie는 .lottie(DotLottie) 아카이브를 내보내나요?',
      a: '아니요. svg2lottie는 간결한 Lottie v5 JSON 문자열만 출력합니다. 이 저장소에는 DotLottie 패키저나 브라우저 DOM 렌더러가 없으며, DotLottie 포장이 필요하면 출력된 JSON을 별도로 패키징해야 합니다.',
    },
    {
      q: '내 SVG 파일이 서버로 업로드되나요?',
      a: '아니요. 온라인 변환기는 엄격한 동일 출처 CSP 아래 브라우저 Web Worker에서 Rust + WebAssembly 컴파일러를 로컬 실행합니다(입력 1 MiB, 미리보기 8 MiB, 타임아웃 15초). SVG 원본과 생성된 Lottie JSON은 기기에만 남습니다.',
    },
  ],
};
