import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('./assets/icons/*', { eager: true });
export const icon = (name: string) => {
  const f = files[`./assets/icons/${name}`];
  if (!f) throw new Error(`アイコンがありません: ${name}`);
  return f.default.src;
};

/** 冒頭に出す技術。mobile はスマートフォンでも出す8個 */
export const techs = [
  { id: 'gemini', name: 'Gemini', file: 't-googlegemini.svg', mobile: true },
  { id: 'whisper', name: 'Whisper', file: 't-openai.svg', mobile: true },
  { id: 'python', name: 'Python', file: 't-python.svg', mobile: true },
  { id: 'claude', name: 'Claude', file: 't-claude.svg', mobile: true },
  { id: 'chrome', name: 'Chrome拡張', file: 't-googlechrome.svg', mobile: false },
  { id: 'fastapi', name: 'FastAPI', file: 't-fastapi.svg', mobile: false },
  { id: 'wordpress', name: 'WordPress', file: 't-wordpress.svg', mobile: false },
  { id: 'qwen', name: 'Qwen', file: 't-qwen.svg', mobile: true },
  { id: 'webgpu', name: 'WebGPU', file: 't-webgpu.svg', mobile: true },
  { id: 'react', name: 'React', file: 't-react.svg', mobile: true },
  { id: 'postgresql', name: 'PostgreSQL', file: 't-postgresql.svg', mobile: true },
  { id: 'cuda', name: 'CUDA', file: 't-nvidia.svg', mobile: false },
  { id: 'next', name: 'Next.js', file: 't-nextdotjs.svg', mobile: false },
  { id: 'rn', name: 'React Native', file: 't-react.svg', mobile: false },
];

export interface Product {
  slug: string;
  name: string;
  category: 'メディア' | 'アプリ' | 'Chromeプラグイン';
  /** 一言。「/」は折り返してよい所（title、lead も同じ） */
  tag: string;
  file: string;
  /** 冒頭で寄り合う技術 */
  from: string[];
  status: string;
  title: string;
  bg: string;
  color: string;
  /** 技術の1文 */
  lead: string;
  /** 主な技術。3つまで */
  tech: { name: string; file?: string }[];
}
export const phrases = (s: string) => s.split('/');

/**
 * トップの並び順。from は、冒頭で寄り合う技術（実際に使っているもの）
 */
export const products: Product[] = [
  { slug: 'shift', name: 'Shiftシリーズ', category: 'メディア', tag: '4つの業界の/動きを伝える/専門メディア', file: 'logishift.png', from: ['gemini', 'python', 'wordpress'],
    status: '公開中', title: 'Shiftシリーズ', bg: '#0D2F45', color: '#22C3E6',
    lead: 'ニュースを/AIが採点し、/関連情報を/集めて、/詳しい記事に。',
    tech: [{ name: 'Gemini API', file: 't-googlegemini.svg' }, { name: 'FAISS' }, { name: 'GitHub Actions', file: 't-githubactions.svg' }] },
  { slug: 'leadhub', name: 'LeadHub', category: 'メディア', tag: '業種ごとの/数字で/絞り込める、/無料の営業リスト', file: 'leadhub.png', from: ['postgresql', 'fastapi', 'next'],
    status: '公開中', title: 'LeadHub', bg: '#12404A', color: '#5FD8CC',
    lead: '業界ごとの/政府データ/などを、/ETLで/1つにまとめる。',
    tech: [{ name: 'PostgreSQL・PostGIS', file: 't-postgresql.svg' }, { name: 'FastAPI', file: 't-fastapi.svg' }, { name: 'Next.js', file: 't-nextdotjs.svg' }] },
  { slug: 'glance', name: 'Glance', category: 'アプリ', tag: '流入・SEO・SNSなどの/複数指標を、/複数サイト/まとめて分析', file: 'glance.svg', from: ['postgresql', 'fastapi', 'next'],
    status: 'デモ公開中', title: 'Glance', bg: '#1B2140', color: '#7F9DFF',
    lead: '5種類の/サービスの/数字を、/自分の/データベースに/集める。',
    tech: [{ name: 'FastAPI', file: 't-fastapi.svg' }, { name: 'PostgreSQL', file: 't-postgresql.svg' }, { name: 'Next.js', file: 't-nextdotjs.svg' }] },
  { slug: 'bloom', name: 'BLOOM', category: 'アプリ', tag: '好きなAI/キャラクターを/つくって、/話して深める日記', file: 'bloom.png', from: ['gemini', 'next', 'rn'],
    status: 'Web版を公開中', title: 'BLOOM', bg: '#4A2C5E', color: '#FF9FB5',
    lead: '好きなキャラが、/過去の日記も/参照して、/コメントして/くれる。',
    tech: [{ name: 'Gemini API', file: 't-googlegemini.svg' }, { name: 'pgvector' }, { name: 'React Native', file: 't-react.svg' }] },
  { slug: 'nazotoki', name: '謎解きはブランチの前に', category: 'アプリ', tag: 'ブラウザの中の/AIが出題する、/一人でできる/水平思考クイズ', file: 'nazotoki.svg', from: ['qwen', 'webgpu', 'react'],
    status: '試作', title: '謎解きは/ブランチの前に', bg: '#33211A', color: '#F0CD7C',
    lead: '通信なしで、/AIが質問に/答える、/水平思考/クイズ。',
    tech: [{ name: 'WebGPU', file: 't-webgpu.svg' }, { name: 'WebLLM' }, { name: 'Qwen3.5-4B', file: 't-qwen.svg' }] },
  { slug: 'site-vuln-checker', name: 'サイト脆弱性チェッカー', category: 'Chromeプラグイン', tag: '米政府機関の/最新脆弱性DBで、/Webサイトを/簡易チェック', file: 'svc.png', from: ['chrome', 'python'],
    status: 'コード公開', title: 'サイト脆弱性/チェッカー', bg: '#22303F', color: '#FF7D6E',
    lead: '米政府機関の/データを/毎日ためて、/サイトを/診断する。',
    tech: [{ name: 'Chrome拡張', file: 't-googlechrome.svg' }, { name: 'NVD・CISA KEV・EPSS' }, { name: 'Python', file: 't-python.svg' }] },
  { slug: 'yayoi-copilot', name: 'Yayoi Copilot', category: 'Chromeプラグイン', tag: '音声入力で、/仕訳登録など/会計ソフトの/画面操作を可能に', file: 'yayoi.svg', from: ['claude', 'chrome', 'fastapi'],
    status: '自分用', title: 'Yayoi Copilot', bg: '#14493A', color: '#7FE0A4',
    lead: '話すだけで、/会計ソフトの/画面が/自動で動く。',
    tech: [{ name: 'Claude API', file: 't-claude.svg' }, { name: 'Chrome拡張', file: 't-googlechrome.svg' }, { name: 'FastAPI', file: 't-fastapi.svg' }] },
  { slug: 'kotoba-desktop', name: 'kotoba-desktop', category: 'アプリ', tag: 'ローカルAIで、/音声入力を/より正確に', file: 'kotoba.png', from: ['whisper', 'cuda', 'python'],
    status: '公開中（v0.1.0）', title: 'kotoba-desktop', bg: '#123A6B', color: '#6AB7FF',
    lead: '手元の/GPUだけで、/声を正確に/文字にする。',
    tech: [{ name: 'Whisper', file: 't-openai.svg' }, { name: 'CUDA', file: 't-nvidia.svg' }, { name: 'Python', file: 't-python.svg' }] },
];

export const detailUrl = (slug: string) => {
  if (!products.some((x) => x.slug === slug)) throw new Error(`作品がありません: ${slug}`);
  return `/works/${slug}`;
};

/**
 * 年表。since は始めた日。LogiShift・TechShift・BLOOM・FinShift の月は本人の決定、ほかは最初のコミットの日
 * slug は開く詳細ページ。Shiftシリーズは4サイトを別々に載せる
 */
const history = [
  { name: 'LogiShift', slug: 'shift', file: 'logishift.png', since: '2026-01-01' },
  { name: 'TechShift', slug: 'shift', file: 'techshift.svg', since: '2026-02-01' },
  { name: 'BLOOM', slug: 'bloom', file: 'bloom.png', since: '2026-02-01' },
  { name: '謎解きはブランチの前に', slug: 'nazotoki', file: 'nazotoki.svg', since: '2026-04-27' },
  { name: 'Yayoi Copilot', slug: 'yayoi-copilot', file: 'yayoi.svg', since: '2026-06-26' },
  { name: 'ConShift', slug: 'shift', file: 'conshift.svg', since: '2026-08-01' },
  { name: 'LeadHub', slug: 'leadhub', file: 'leadhub.png', since: '2026-08-16' },
  { name: 'kotoba-desktop', slug: 'kotoba-desktop', file: 'kotoba.png', since: '2026-10-16' },
  { name: 'サイト脆弱性チェッカー', slug: 'site-vuln-checker', file: 'svc.png', since: '2026-10-29' },
  { name: 'Glance', slug: 'glance', file: 'glance.svg', since: '2026-11-10' },
  { name: 'FinShift', slug: 'shift', file: 'finshift.svg', since: '2026-12-01' },
];
// 横の位置。1か月 = 1。近すぎるものは、前後に押し分けて1か月分あける
const x = history.map((h) => +h.since.slice(0, 4) * 12 + +h.since.slice(5, 7) + (+h.since.slice(8) - 1) / 31);
for (let n = 0; n < 500; n++)
  for (let i = 1; i < x.length; i++) {
    const lack = 1 - (x[i] - x[i - 1]);
    if (lack > 0) { x[i - 1] -= lack / 2; x[i] += lack / 2; }
  }
export const timeline = history.map((h, i) => ({
  ...h,
  x: +(x[i] - x[0]).toFixed(2),
  year: `${+h.since.slice(0, 4)}年`,
  month: `${+h.since.slice(5, 7)}月`,
  /** 年が変わる所だけ、横並びでも年を出す */
  newYear: i === 0 || h.since.slice(0, 4) !== history[i - 1].since.slice(0, 4),
}));
/** 右端の空の枠の位置。線はここまで引く */
export const nextX = timeline[timeline.length - 1].x + 1;
