import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s)!;
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];

const root = document.documentElement;
const track = $('.track');
const stage = $('.stage');
const hero = $('.hero');
const shelf = $('.shelf');
const overview = $('.overview');
const slots = $$('.shelf li');

/** 時間の配分。1 = 画面の高さ1つ分のスクロール */
const LIST = { in: 0.08, ready: 0.75, hold: 0.95, out: 1.3 };
const HERO = 1.85;
const YEAR = 1.6;
const WORK = { tech: 0.15, drawn: 0.58, product: 0.6, read: 0.83, leave: 1.0, end: 1.3 };
/** 最後の作品のあと、年表が並び終わって見えている所 */
const LINED = { at: 0.8, leave: 0.95, end: 1.27 };
/** スマホで指の操作をするとき。step = 止まる場所どうしの間隔（画面の高さ1つ分が1）、lag = 指を離したあと動きが追いつくまでの秒数 */
const TOUCH = { step: 0.7, lag: 1.2 };

/** 変形の影響を受けない、stage の中での中心の位置 */
function center(el: HTMLElement) {
  let x = el.offsetWidth / 2;
  let y = el.offsetHeight / 2;
  for (let e: HTMLElement | null = el; e && e !== stage; e = e.offsetParent as HTMLElement | null) {
    x += e.offsetLeft;
    y += e.offsetTop;
  }
  return { x, y };
}

const motionOk = '(min-height: 500px) and (prefers-reduced-motion: no-preference)';
const mm = gsap.matchMedia();

mm.add({ desk: `(min-width: 768px) and ${motionOk}`, mob: `(max-width: 767px) and ${motionOk}`, touch: `(max-width: 767px) and (pointer: coarse) and ${motionOk}` }, (ctx) => {
  const mob = !!ctx.conditions?.mob;
  const touch = !!ctx.conditions?.touch;
  root.classList.add('motion');
  root.classList.toggle('snap', touch);
  const W = () => stage.clientWidth;
  // スマホはアドレスバーの出入りで高さが変わる。中身は低いほう（H）に合わせて置き、画面の外へ出す距離は高いほう（FAR）で測る
  const H = () => hero.clientHeight;
  const FAR = () => overview.offsetHeight;

  // ---------- 冒頭（自動で進む） ----------
  const row = (top: boolean) => H() * (mob ? (top ? 0.14 : 0.83) : top ? 0.135 : 0.835);
  const heroPos = (i: number) => ({ x: W() * (0.5 + ((i % 4) - 1.5) * (mob ? 0.235 : 0.215)), y: row(i < 4) });

  const techs = $$('.techs li').filter((l) => getComputedStyle(l).display !== 'none');
  const half = techs.length / 2;
  const place = () =>
    techs.forEach((l, i) => {
      const k = i % half;
      gsap.set(l, {
        left: W() * (0.5 + (k - (half - 1) / 2) * (mob ? 0.235 : 0.13)),
        top: row(i < half) + (k % 2 ? 1 : -1) * (mob ? 8 : 12),
      });
    });
  place();

  const intro = gsap.timeline({ delay: 0.25 });
  // 上下と左右に散らばる順で出す。間隔はだんだん縮まる
  const order = mob ? [1, 6, 3, 4, 0, 7, 2, 5] : [2, 11, 5, 7, 0, 9, 13, 3, 8, 6, 12, 1, 10, 4];
  order.forEach((n, k) => {
    const l = techs[n];
    const at = 1.05 * Math.pow(k / order.length, 0.72);
    intro.from($('img', l), { scale: 0, rotation: -40, duration: 0.45, ease: 'back.out(2.2)' }, at);
    intro.from($('span', l), { opacity: 0, duration: 0.25 }, at + 0.15);
  });

  const T0 = 1.85;
  // 組み合わさる間は、元のアイコンを薄くして、動くものを目立たせる
  intro.to(techs.map((l) => $('span', l)), { opacity: 0, duration: 0.2 }, T0 - 0.1);
  intro.to(techs.map((l) => $('img', l)), { opacity: 0.22, duration: 0.2 }, T0 - 0.05);
  const lastUse = new Map<HTMLElement, number>();
  const clones: HTMLElement[] = [];
  slots.forEach((slot, i) => {
    const at = T0 + 0.95 * Math.pow(i / slots.length, 0.78);
    const from = slot.dataset.from!.split(' ').map((id) => techs.find((l) => l.dataset.tech === id)).filter((l) => !!l);
    const p = heroPos(i);
    from.forEach((l, j) => {
      lastUse.set(l, at);
      const c = $('img', l).cloneNode() as HTMLElement;
      c.className = 'clone';
      hero.append(c);
      clones.push(c);
      const a = (j / from.length) * Math.PI * 2 - Math.PI / 2;
      const near = from.length > 1 ? 30 : 0;
      intro.set(c, { x: parseFloat(l.style.left), y: parseFloat(l.style.top), opacity: 1 }, at);
      intro.to(c, { x: p.x + Math.cos(a) * near, y: p.y + Math.sin(a) * near, duration: 0.36, ease: 'power3.inOut' }, at);
      // 名前の上を横切るものは、その間だけ消して、名前を読めるままにする
      if (Math.abs(parseFloat(l.style.top) - p.y) > H() * 0.3) intro.to(c, { keyframes: { opacity: [1, 0, 0, 1] }, duration: 0.36, ease: 'none' }, at + 0.01);
      intro.to(c, { x: p.x, y: p.y, scale: 0.2, rotation: 90, duration: 0.16, ease: 'power2.in' }, at + 0.36);
      intro.to(c, { opacity: 0, duration: 0.05 }, at + 0.48);
    });
    intro.from($('.pop', slot), { scale: 0, duration: 0.42, ease: 'back.out(2.4)' }, at + 0.47);
  });
  gsap.set(clones, { opacity: 0 });
  lastUse.forEach((at, l) => intro.to(l, { opacity: 0, duration: 0.12 }, at));
  intro.from('.hint', { opacity: 0, duration: 0.4 }, '-=0.3');
  // 同じ訪問（同じタブ）では1回だけ見せる。保存が使えない設定では毎回見せる
  const seen = { get: () => { try { return sessionStorage.getItem('intro'); } catch { return null; } }, set: () => { try { sessionStorage.setItem('intro', '1'); } catch { /* 毎回見せる */ } } };
  if (seen.get()) intro.progress(1, true);
  else intro.eventCallback('onComplete', seen.set);

  // ---------- スクロールで進む ----------
  const works = $$('.work');
  const starts = works.map((_, i) => HERO + i * WORK.end);
  const total = starts[starts.length - 1] + YEAR;
  // スマホで指を離したときに止まる場面。止めるのはブラウザ（top.css の scroll-snap）。
  // next は、止まったあと次の動きが始まる時刻。その間は何も動かないので、スクロールさせずに飛ばす
  const end = starts[starts.length - 1];
  const rests = [
    { at: 0, next: LIST.in },
    { at: LIST.hold, next: LIST.out },
    ...starts.slice(0, -1).flatMap((b) => [{ at: b + WORK.drawn, next: b + WORK.product }, { at: b + WORK.read, next: b + WORK.leave }]),
    { at: end + LINED.at, next: end + LINED.leave },
    { at: end + LINED.end, next: total },
  ];
  // スクロール量と時刻の対応。スマホだけ、止まる場面の間隔をそろえる
  const knots = touch ? rests.flatMap(({ at, next }, i) => [[i * TOUCH.step, at], [i * TOUCH.step + 0.02, next]]).slice(0, -1) : [[0, 0], [total, total]];
  const convert = (v: number, a: 0 | 1, b: 0 | 1) => {
    const k = Math.max(1, knots.findIndex((n) => n[a] >= v)) || 1;
    const [p, q] = v >= knots[knots.length - 1][a] ? knots.slice(-2) : [knots[k - 1], knots[k]];
    return p[b] + (q[b] - p[b]) * gsap.utils.clamp(0, 1, (v - p[a]) / (q[a] - p[a]));
  };
  const timeAt = (scroll: number) => convert(scroll, 0, 1);
  const scrollAt = (time: number) => convert(time, 1, 0);
  const length = knots[knots.length - 1][0];
  track.style.height = `${(length + 1) * 100}vh`;
  const stops = touch ? rests.map((_, i) => {
    const el = document.createElement('i');
    el.className = 'stop';
    el.style.top = `${i * TOUCH.step * 100}vh`;
    return el;
  }) : [];
  track.append(...stops);

  // 中身は前の作品を手前に置く。棚へ向かう画面が、次の作品の絵に隠れない
  works.forEach((w, i) => {
    gsap.set($('.bg', w), { zIndex: 1 + i, yPercent: 100 });
    gsap.set($('.content', w), { zIndex: 40 - i });
  });

  const range = {
    trigger: track,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (s: ScrollTrigger) => {
      // 冒頭の途中でスクロールされたら、すぐ完成形にする
      if (s.progress > 0.004 && intro.isActive()) gsap.to(intro, { progress: 1, duration: 0.25, overwrite: true });
      // 詳細ページから途中の場面へ来たとき（冒頭が始まる前）は、最初から完成形にする
      else if (s.progress > 0.004 && intro.progress() === 0) intro.progress(1, true);
      const at = timeAt(s.progress * length);
      if (touch) gsap.to(tl, { time: at, duration: TOUCH.lag, ease: 'power2.out', overwrite: true });
      works.forEach((w, i) => {
        w.classList.toggle('on', at >= starts[i] && (i === works.length - 1 || at < starts[i] + WORK.leave));
        w.classList.toggle('near', at >= starts[i] - 0.6 && at < starts[i] + WORK.end + 0.2);
      });
      const listed = at > LIST.ready && at < LIST.out;
      overview.classList.toggle('on', listed);
      shelf.classList.toggle('listed', listed);
      shelf.classList.toggle('ready', at > HERO);
      shelf.classList.toggle('placed', at > starts[works.length - 1]);
    },
  };
  const tl: gsap.core.Timeline = gsap.timeline({
    defaults: { ease: 'none' },
    paused: touch,
    scrollTrigger: touch ? undefined : { ...range, scrub: 0.5, invalidateOnRefresh: true },
  });
  tl.set({}, {}, total);

  const slotScale = mob ? 0.32 : 0.45;
  const heroScale = mob ? 0.68 : 1;
  // 冒頭の8つが、名前の付いた一覧に並び、そのあと棚へ入る
  const spots = $$('.spot', overview);
  tl.fromTo(overview, { y: () => FAR() }, { y: 0, duration: 0.5, ease: 'power2.inOut' }, LIST.in);
  slots.forEach((slot, i) => {
    const fly = $('.fly', slot);
    tl.fromTo(
      fly,
      { x: () => heroPos(i).x - center(slot).x, y: () => heroPos(i).y - center(slot).y, scale: heroScale },
      { x: () => center(spots[i]).x - center(slot).x, y: () => center(spots[i]).y - center(slot).y, scale: () => spots[i].offsetWidth / 88, duration: 0.42, ease: 'power2.inOut' },
      LIST.in + i * 0.02,
    );
    // 一覧から棚へ
    tl.to(fly, { x: 0, y: 0, scale: slotScale, duration: 0.4, ease: 'power2.inOut' }, LIST.out + i * 0.015);
    tl.fromTo(fly, { opacity: 1 }, { opacity: 0.3, duration: 0.1, immediateRender: false }, LIST.out + 0.34 + i * 0.015);
  });
  tl.to('.hint', { opacity: 0, duration: 0.08 }, 0);
  tl.to('h1', { y: () => -H() * 0.22, duration: 0.5 }, LIST.in);
  tl.fromTo(shelf, { '--slot': 0 }, { '--slot': 1, duration: 0.2 }, LIST.out + 0.2);

  // 1つずつずらして出す。はじめの状態を全部に先に当てるため、stagger は使わない
  const each = (els: Element[], from: gsap.TweenVars, to: gsap.TweenVars, at: number, step: number) =>
    els.forEach((e, k) => tl.fromTo(e, from, { ...to, immediateRender: true }, at + k * step));

  const enter = (w: HTMLElement, at: number, dur: number) => {
    tl.to($('.bg', w), { yPercent: 0, duration: dur, ease: 'power2.inOut' }, at);
    // 待つ位置もここで決める。Safariは見た目の設定より先に動くことがあり、読み込み後に測り直す必要がある
    tl.fromTo($('.content', w), { y: () => FAR() }, { y: 0, duration: dur, ease: 'power2.inOut', immediateRender: true }, at);
  };
  enter(works[0], HERO - 0.5, 0.5);

  // 待っているあいだの小さな揺れ。見えている作品だけ動かす
  const pos = (p: number) => () => track.offsetTop + scrollAt(p) * (track.offsetHeight - FAR()) / length;
  const idle = (from: number, to: number, tweens: gsap.core.Tween[]) => {
    tweens.forEach((t) => t.pause());
    ScrollTrigger.create({ start: pos(from), end: pos(to), onToggle: (s) => tweens.forEach((t) => {
      gsap.killTweensOf(t);
      if (s.isActive) return void t.play();
      // 途中で止めず、揺れの始まりの位置へ戻す
      t.pause();
      const loop = 2 * (t.duration() + t.repeatDelay());
      gsap.to(t, { totalTime: Math.round(t.totalTime() / loop) * loop, duration: 0.3, ease: 'power1.out' });
    }) });
  };

  const scene = (i: number, art: (at: number) => void) => {
    const w = works[i];
    const b = starts[i];
    tl.fromTo($('.with', w), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.1 }, b + WORK.tech);
    art(b + WORK.tech);
    // 製品になる
    const p = b + WORK.product;
    tl.to($('.lead', w), { opacity: 0, y: -30, duration: 0.05 }, p);
    tl.fromTo($('.info', w), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.1, ease: 'power2.out' }, p + 0.05);
    tl.fromTo($('.more', w), { opacity: 0 }, { opacity: 1, duration: 0.08 }, p + 0.09);
    // 棚へ入り、同時に次が来る
    const q = b + WORK.leave;
    const d = WORK.end - WORK.leave;
    const screen = $('.screen', w);
    tl.to($('.copy', w), { opacity: 0, y: -50, duration: d * 0.4 }, q);
    tl.to(screen, {
      x: () => center(slots[i]).x - center(screen).x,
      y: () => center(slots[i]).y - center(screen).y,
      scale: () => (mob ? 30 : 44) / screen.offsetWidth,
      duration: d * 0.72,
      ease: 'power2.inOut',
    }, q);
    tl.to(screen, { opacity: 0, duration: 0.02 }, q + d * 0.7);
    const fly = $('.fly', slots[i]);
    tl.to(fly, { opacity: 1, scale: slotScale * 1.45, duration: 0.04 }, q + d * 0.68);
    tl.to(fly, { scale: slotScale, duration: 0.05 }, q + d * 0.68 + 0.04);
    enter(works[i + 1], q, d);
  };

  // 並び順は data.ts とページで決まる。ここでは id で場面を選ぶ
  const [SHIFT, KOTOBA, LEADHUB, NAZOTOKI, GLANCE, BLOOM, SVC, YAYOI] = ['shift', 'kotoba-desktop', 'leadhub', 'nazotoki', 'glance', 'bloom', 'site-vuln-checker', 'yayoi-copilot'].map((id) => works.findIndex((w) => w.id === id));

  const draw = (els: Element[], at: number, dur: number, step: number) =>
    each(els, { strokeDasharray: 1, strokeDashoffset: 1.02 }, { strokeDashoffset: 0, duration: dur }, at, step);

  // Shiftシリーズ
  scene(SHIFT, (at) => {
    const w = works[SHIFT];
    const strips = $$<SVGGElement>('.strip', w);
    strips.forEach((s, k) => {
      const { x, y, r } = s.dataset;
      tl.fromTo(s, { x: +x!, y: +y!, rotation: +r!, transformOrigin: '50% 50%' }, { x: 0, y: 0, rotation: 0, duration: 0.12, ease: 'power2.inOut' }, at - 0.04 + k * 0.008);
    });
    each($$('.score', w), { opacity: 0 }, { opacity: 1, duration: 0.03 }, at + 0.12, 0.008);
    tl.fromTo($$('.drop', w), { opacity: 1 }, { opacity: 0.28, duration: 0.05 }, at + 0.19);
    tl.from($$('.keep .face', w), { attr: { fill: '#0D2F45' }, duration: 0.05 }, at + 0.19);
    // 選んだニュースについて、関連情報を集める
    tl.fromTo($('.best', w), { attr: { stroke: '#7C9CAE', 'stroke-width': 1.5 } }, { attr: { stroke: '#22C3E6', 'stroke-width': 3 }, duration: 0.02 }, at + 0.18);
    tl.from($('.desk', w), { opacity: 0, scale: 0.85, transformOrigin: '50% 50%', duration: 0.05 }, at + 0.19);
    draw($$('.in', w), at + 0.21, 0.04, 0.006);
    each($$('.find', w), { opacity: 0, x: -36 }, { opacity: 1, x: 0, duration: 0.03, ease: 'power2.out' }, at + 0.24, 0.022);
    // 集めた情報が、記事の1節ずつになる
    tl.from($('.doc', w), { opacity: 0, x: 40, duration: 0.04, ease: 'power2.out' }, at + 0.26);
    draw($$('.out', w), at + 0.29, 0.03, 0.026);
    each($$('.line', w), { scaleX: 0 }, { scaleX: 1, duration: 0.018 }, at + 0.305, 0.0065);
    draw($$('.check', w), at + 0.34, 0.02, 0.02);
    // できた記事が、4つのサイトの画面に広がる
    const p = starts[SHIFT] + WORK.product;
    const vis = $('.visual', w);
    tl.to($('.art', w), { opacity: 0, duration: 0.08 }, p + 0.02);
    $$('.shots figure', w).forEach((im, k) => {
      const box = () => ({ x: vis.offsetWidth * 0.84, y: vis.offsetHeight / 2 });
      tl.fromTo(
        im,
        { x: () => box().x - im.offsetLeft - im.offsetWidth / 2, y: () => box().y - im.offsetTop - im.offsetHeight / 2, scale: 0.4, opacity: 0 },
        { x: 0, y: 0, scale: 1, duration: 0.12, ease: 'power2.out' },
        p + k * 0.008,
      );
      tl.to(im, { opacity: 1, duration: 0.03 }, p + k * 0.008);
    });
  });
  idle(HERO - 0.5, HERO + 0.3, $$<SVGGElement>('.float', works[SHIFT]).map((f, k) =>
    gsap.to(f, { y: k % 2 ? 9 : -9, x: k % 3 ? 5 : -5, duration: 1.6 + (k % 4) * 0.3, ease: 'sine.inOut', yoyo: true, repeat: -1 })));

  // kotoba-desktop
  scene(KOTOBA, (at) => {
    const w = works[KOTOBA];
    // 同じ声を、2つの段が同時に文字にしていく
    each($$('.lane', w), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.05, ease: 'power2.out' }, at - 0.04, 0.02);
    tl.from($('.chip', w), { opacity: 0, scale: 0.6, transformOrigin: '50% 50%', duration: 0.05 }, at + 0.01);
    each(gsap.utils.shuffle($$('.core', w)), { opacity: 0.25 }, { opacity: 1, duration: 0.02 }, at + 0.05, 0.022);
    const write = (sel: string) => $$(sel, w).forEach((c, k, all) =>
      tl.fromTo(c, { y: -46, opacity: 0 }, { y: 0, opacity: 1, duration: 0.035, ease: 'power2.out', immediateRender: true }, at + 0.05 + (k / all.length) * 0.17));
    write('.ch-a');
    write('.ch-b');
    // 違いが出た言葉にだけ、印を付ける
    draw($$('.miss', w), at + 0.26, 0.04, 0.02);
    each($$('.hit', w), { scaleX: 0 }, { scaleX: 1, duration: 0.04 }, at + 0.28, 0.02);
    tl.fromTo($$('[data-word]', w), { attr: { fill: '#ffffff' } }, { attr: { fill: '#0C2C54' }, duration: 0.03 }, at + 0.29);
    tl.from($('.rate', w), { opacity: 0, x: -20, duration: 0.04, ease: 'power2.out' }, at + 0.34);
    const p = starts[KOTOBA] + WORK.product;
    tl.to($('.art', w), { opacity: 0, duration: 0.03 }, p + 0.01);
    tl.fromTo($('.screen', w), { opacity: 0, scale: 0.9 }, { opacity: 1, duration: 0.04 }, p + 0.04);
    tl.to($('.screen', w), { scale: 1, duration: 0.09, ease: 'power2.out' }, p + 0.04);
  });
  idle(starts[KOTOBA] - 0.3, starts[KOTOBA] + 0.6, $$<SVGRectElement>('.bar', works[KOTOBA]).map((r, k) =>
    gsap.fromTo(r, { scaleY: 0.45, svgOrigin: '0 44' }, { scaleY: 1.1, svgOrigin: '0 44', duration: 0.35 + ((k * 7) % 5) * 0.09, ease: 'sine.inOut', yoyo: true, repeat: -1 })));

  // 絵が消えるのと同時に、絵の中の場所（x, y は絵の座標）から実際の画面が広がる
  const reveal = (i: number, x = 320, y = 220, scale = 0.9) => {
    const p = starts[i] + WORK.product;
    const vis = $('.visual', works[i]);
    const screen = $('.screen', works[i]);
    tl.to($('.art', works[i]), { opacity: 0, duration: 0.03 }, p);
    tl.fromTo(
      screen,
      { x: () => (x / 640 - 0.5) * vis.offsetWidth, y: () => (y / 440 - 0.5) * vis.offsetHeight, scale, opacity: 0 },
      { x: 0, y: 0, scale: 1, duration: 0.12, ease: 'power2.out' },
      p + 0.01,
    );
    tl.to(screen, { opacity: 1, duration: 0.015 }, p + 0.018);
  };
  const float = (els: Element[], size = 8) => els.map((f, n) => {
    const k = +((f as SVGElement).dataset.k ?? n);
    return gsap.to(f, { y: k % 2 ? size : -size, x: k % 3 ? size / 2 : -size / 2, duration: 1.6 + (k % 4) * 0.3, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  });
  const mid = { transformOrigin: '50% 50%' };

  // LeadHub
  scene(LEADHUB, (at) => {
    const w = works[LEADHUB];
    $$<SVGGElement>('.sheet', w).forEach((s, k) => {
      const { x, y, r } = s.dataset;
      tl.fromTo(s, { x: +x!, y: +y!, rotation: +r!, ...mid }, { x: 0, y: 0, rotation: 0, duration: 0.12, ease: 'power2.inOut' }, at - 0.04 + k * 0.015);
    });
    tl.from($('.etl', w), { opacity: 0, scale: 0.8, ...mid, duration: 0.05 }, at + 0.05);
    tl.from($('.table', w), { opacity: 0, x: 40, duration: 0.05, ease: 'power2.out' }, at + 0.07);
    draw($$('.link', w), at + 0.09, 0.05, 0.012);
    // 機関ごとのデータが、順に「抽出」へ流れ込む
    $$<SVGRectElement>('.pack', w).forEach((r, k) => {
      const t = at + 0.13 + k * 0.022;
      tl.fromTo(r, { x: +r.dataset.x!, y: +r.dataset.y! }, { x: 0, y: 0, duration: 0.05, ease: 'power1.in', immediateRender: true }, t);
      tl.to(r, { keyframes: { opacity: [0, 1, 1, 0] }, duration: 0.052 }, t);
    });
    each($$('.step', w), { opacity: 0 }, { opacity: 1, duration: 0.03 }, at + 0.17, 0.045);
    draw([$('.load', w)], at + 0.28, 0.04, 0);
    each($$('.row', w), { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.03, ease: 'power2.out' }, at + 0.3, 0.016);
    each($$('.amount', w), { scaleX: 0 }, { scaleX: 1, duration: 0.05, ease: 'power2.out' }, at + 0.32, 0.016);
    reveal(LEADHUB, 543, 220, 0.3);
  });
  idle(starts[LEADHUB] - 0.3, starts[LEADHUB] + 0.3, float($$('.float', works[LEADHUB])));

  // 謎解きはブランチの前に
  scene(NAZOTOKI, (at) => {
    const w = works[NAZOTOKI];
    // 通信を切っても、AIは答え続ける
    draw([$('.cut', w)], at - 0.1, 0.04, 0);
    tl.fromTo($$('.wave', w), { attr: { stroke: '#F5EFE2' } }, { attr: { stroke: '#6B5C46' }, duration: 0.04 }, at - 0.08);
    tl.from($('.off', w), { opacity: 0, x: 16, duration: 0.03 }, at - 0.06);
    tl.fromTo($('.why', w), { opacity: 0 }, { opacity: 1, duration: 0.03 }, at - 0.02);
    // 質問を重ねると、メイドが「はい」「いいえ」だけで答える
    const [q, m, a] = [$$('.q', w), $$('.maid', w), $$('.a', w)];
    q.forEach((e, k) => {
      const t = at + 0.02 + k * 0.115;
      tl.fromTo(e, { x: 90, opacity: 0 }, { x: 0, opacity: 1, duration: 0.03, ease: 'power2.out', immediateRender: true }, t);
      tl.fromTo(m[k], { scale: 0, ...mid }, { scale: 1, duration: 0.03, ease: 'back.out(2)', immediateRender: true }, t + 0.035);
      tl.fromTo(a[k], { opacity: 0, scale: 0.4, transformOrigin: '0 50%' }, { opacity: 1, scale: 1, duration: 0.03, ease: 'back.out(1.8)', immediateRender: true }, t + 0.06);
    });
    reveal(NAZOTOKI);
  });
  idle(starts[NAZOTOKI] - 0.3, starts[NAZOTOKI] + 0.6, [
    gsap.fromTo($('.flame', works[NAZOTOKI]), { scaleY: 0.9, scaleX: 1.05, svgOrigin: '566 100' }, { scaleY: 1.12, scaleX: 0.94, svgOrigin: '566 100', duration: 0.35, ease: 'sine.inOut', yoyo: true, repeat: -1 }),
  ]);

  // Glance
  scene(GLANCE, (at) => {
    const w = works[GLANCE];
    tl.from($('.frame', w), { opacity: 0, duration: 0.06 }, at + 0.1);
    each($$('.win', w), { opacity: 1 }, { opacity: 0, duration: 0.05 }, at + 0.04, 0.02);
    const fly = (sel: string, scale: number) => $$<SVGGElement>(sel, w).forEach((g, k) => {
      tl.fromTo(g, { x: +g.dataset.x!, y: +g.dataset.y!, scale, svgOrigin: `0 ${22 + k * 76}` }, { x: 0, y: 0, scale: 1, duration: 0.14, ease: 'power2.inOut' }, at + 0.05 + k * 0.02);
    });
    fly('.curve', 0.485);
    fly('.name', 1);
    each($$('.day', w), { opacity: 0 }, { opacity: 1, duration: 0.03 }, at + 0.25, 0.015);
    reveal(GLANCE);
  });
  idle(starts[GLANCE] - 0.3, starts[GLANCE] + 0.2, float($$('.float', works[GLANCE]), 6));

  // BLOOM
  scene(BLOOM, (at) => {
    const w = works[BLOOM];
    // 1. 名前・役割・口調・画像を決めて、キャラクターをつくる
    each($$('.set', w), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.03, ease: 'power2.out' }, at - 0.17, 0.035);
    tl.fromTo($('.born', w), { scale: 0, rotation: -40, svgOrigin: '0 0' }, { scale: 1, rotation: 0, duration: 0.05, ease: 'back.out(2)', immediateRender: true }, at - 0.06);
    // 2. 今日の日記に近い、過去の日記を見つける
    draw($$('.link', w), at + 0.02, 0.05, 0.03);
    each($$('.on', w), { opacity: 0 }, { opacity: 1, duration: 0.025 }, at + 0.06, 0.035);
    $$('.near', w).forEach((n, k) => tl.fromTo($$('.memo', n), { attr: { fill: '#ffffff' } }, { attr: { fill: '#3A1F4C' }, duration: 0.025, immediateRender: true }, at + 0.06 + k * 0.035));
    tl.to($$('.far', w), { opacity: 0.4, duration: 0.05 }, at + 0.09);
    // 3. つくったキャラクターが、それを読んでコメントする
    draw($$('.back', w), at + 0.13, 0.06, 0.01);
    const talker = $<SVGGElement>('.talker', w);
    tl.fromTo(talker, { x: +talker.dataset.x!, y: +talker.dataset.y!, scale: 0.8, svgOrigin: '0 0' }, { x: 0, y: 0, scale: 1, duration: 0.07, ease: 'power2.inOut', immediateRender: true }, at + 0.14);
    tl.fromTo(talker, { opacity: 0 }, { opacity: 1, duration: 0.005, immediateRender: true }, at + 0.13);
    // 返事の前だけは、スクロールではなく時間で0.8秒待つ
    const reply = gsap.timeline({ paused: true });
    gsap.set([$('.think', w), $('.reply', w)], { opacity: 0 });
    reply.fromTo($('.think', w), { opacity: 0 }, { opacity: 1, duration: 0.12 }, 0);
    $$('.dot', w).forEach((d, k) => reply.to(d, { y: -7, duration: 0.14, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 0.1 + k * 0.14));
    reply.to($('.think', w), { opacity: 0, duration: 0.05 }, 0.8);
    reply.fromTo($('.reply', w), { opacity: 0, scale: 0.6, transformOrigin: '0 0' }, { opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(1.5)' }, 0.8);
    ScrollTrigger.create({ start: pos(at + 0.2), end: 'max', onEnter: () => reply.play(), onLeaveBack: () => reply.pause(0) });
    reveal(BLOOM);
  });

  // サイト脆弱性チェッカー
  scene(SVC, (at) => {
    const w = works[SVC];
    // 1. 政府機関のデータが、毎日1日分ずつデータベースにたまる
    tl.from($('.daily', w), { opacity: 0, scale: 0.5, ...mid, duration: 0.05 }, at - 0.06);
    tl.from($('.db', w), { opacity: 0, y: -30, duration: 0.05, ease: 'power2.out' }, at - 0.04);
    draw($$('.feed', w), at - 0.03, 0.05, 0.02);
    tl.fromTo($('.turn', w), { rotation: 0, svgOrigin: '310 115' }, { rotation: 1080, duration: 0.24 }, at);
    $$<SVGGElement>('.day', w).forEach((d, k) => {
      const t = at + 0.02 + k * 0.038;
      tl.fromTo(d, { x: -222, y: +d.dataset.y!, scale: 0.3, opacity: 0, ...mid }, { x: 0, y: 0, scale: 1, duration: 0.05, ease: 'power2.out', immediateRender: true }, t);
      tl.to(d, { opacity: 1, duration: 0.015 }, t);
    });
    // 2. たまったデータをもとに、手元のサイトを端から調べる
    draw([$('.use', w)], at + 0.23, 0.03, 0);
    tl.fromTo($('.scan', w), { x: 0 }, { x: 632, duration: 0.12 }, at + 0.26);
    tl.to($('.scan', w), { keyframes: { opacity: [0, 1, 1, 1, 0] }, duration: 0.125 }, at + 0.258);
    each($$('.result', w), { opacity: 0 }, { opacity: 1, duration: 0.02 }, at + 0.295, 0.04);
    reveal(SVC);
  });

  // Yayoi Copilot
  scene(YAYOI, (at) => {
    const w = works[YAYOI];
    // 話した所から、声の波が文字に変わる
    tl.fromTo($('#said rect', w), { attr: { width: 0 } }, { attr: { width: 424 }, duration: 0.16 }, at - 0.17);
    tl.fromTo($('#saying rect', w), { attr: { x: 94 } }, { attr: { x: 518 }, duration: 0.16 }, at - 0.17);
    // そのあとは、カーソルがひとりでに画面を操作していく。x, y は最後に押す「登録」からの距離
    tl.from($('.auto', w), { opacity: 0, scale: 0.6, ...mid, duration: 0.03 }, at - 0.01);
    const [cursor, tap] = [$('.cursor', w), $('.tap', w)];
    tl.fromTo(cursor, { x: 190, y: -262, opacity: 0 }, { opacity: 1, duration: 0.01, immediateRender: true }, at - 0.01);
    const move = (x: number, y: number, t: number) => {
      tl.to(cursor, { x, y, duration: 0.032, ease: 'power2.inOut' }, t);
      tl.to(tap, { keyframes: { scale: [1, 0.78, 1] }, svgOrigin: '370 332', duration: 0.014 }, t + 0.032);
    };
    move(-250, -126, at);
    tl.fromTo($('.pick', w), { opacity: 0 }, { opacity: 1, duration: 0.01 }, at + 0.038);
    tl.fromTo($('.picked', w), { attr: { fill: '#ffffff' } }, { attr: { fill: '#0E3529' }, duration: 0.01 }, at + 0.038);
    tl.from($('.form', w), { opacity: 0, x: 30, duration: 0.03, ease: 'power2.out' }, at + 0.045);
    const [mark, field] = [$$('.mark', w), $$('.field', w)];
    $$<SVGRectElement>('.cover', w).forEach((c, k) => {
      const t = at + 0.08 + k * 0.066;
      move(60, -172 + k * 56, t);
      tl.fromTo(mark[k], { scaleX: 0 }, { scaleX: 1, duration: 0.02, immediateRender: true }, t + 0.03);
      tl.fromTo(field[k], { attr: { stroke: '#5E8F7B' } }, { attr: { stroke: '#7FE0A4' }, duration: 0.01, immediateRender: true }, t + 0.036);
      tl.fromTo(c, { attr: { x: 294, width: 116 } }, { attr: { x: 410, width: 0 }, duration: 0.026, immediateRender: true }, t + 0.04);
    });
    move(0, 0, at + 0.28);
    tl.to($('.ok', w), { keyframes: { scale: [1, 0.9, 1] }, ...mid, duration: 0.02 }, at + 0.312);
    tl.from($('.done', w), { opacity: 0, y: 24, duration: 0.03, ease: 'power2.out' }, at + 0.33);
    reveal(YAYOI);
  });
  idle(starts[YAYOI] - 0.3, starts[YAYOI] + 0.17, [
    ...$$('.ring', works[YAYOI]).map((r, k) => gsap.fromTo(r, { scale: 1, opacity: 0.8 }, { scale: 1.5, opacity: 0, transformOrigin: '50% 50%', duration: 1.4, delay: k * 0.7, ease: 'sine.out', repeat: -1 })),
    ...$$('.bar', works[YAYOI]).map((r, k) => gsap.fromTo(r, { scaleY: 0.4, svgOrigin: '0 33' }, { scaleY: 1.1, svgOrigin: '0 33', duration: 0.3 + ((k * 7) % 5) * 0.08, ease: 'sine.inOut', yoyo: true, repeat: -1 })),
  ]);

  // ---------- 年表と終わり ----------
  const last = works[works.length - 1];
  const T = starts[works.length - 1];
  const rows = $$('.year li', last);
  tl.fromTo(shelf, { '--slot': 1 }, { '--slot': 0, duration: 0.1, immediateRender: false }, T);
  tl.fromTo($('.axis', last), { scaleX: 0 }, { scaleX: 1, duration: 0.42 }, T + 0.04);
  const up = T + 0.95;
  // 棚の8つが、作り始めた月の位置へ、古い順に並び直す。
  // Shiftシリーズの残り3サイトは棚にないので、Shiftのアイコンの後ろから分かれて出る
  rows.forEach((li, k) => {
    const at = T + 0.04 + k * 0.028;
    const spot = $('.spot', li);
    if (li.classList.contains('vacant')) return void tl.fromTo(spot, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.08, ease: 'back.out(2)' }, T + 0.6);
    const slot = slots.find((s) => s.dataset.slug === li.dataset.slug)!;
    const own = slot.dataset.file === li.dataset.file;
    spot.classList.toggle('held', own);
    const fly = $('.fly', slot);
    const x = () => center(spot).x - center(slot).x;
    const y = () => center(spot).y - center(slot).y;
    if (own) {
      tl.to(fly, { x, y, scale: () => spot.offsetWidth / 88, duration: 0.2, ease: 'power2.inOut' }, at);
      tl.to(fly, { y: () => y() - FAR(), duration: 0.3, ease: 'power2.inOut' }, up);
    } else {
      // 先頭のShiftが動き出すまでは、その真後ろに隠しておく
      tl.fromTo(spot, { x: () => -x(), y: () => -y(), scale: () => (slotScale * 88) / spot.offsetWidth }, { x: 0, y: 0, scale: 1, duration: 0.2, ease: 'power2.inOut', immediateRender: true }, at);
      tl.fromTo(spot, { opacity: 0 }, { opacity: 1, duration: 0.005, immediateRender: true }, T + 0.03);
    }
    tl.fromTo($('.stem', li), { scaleY: 0 }, { scaleY: 1, duration: 0.05 }, at + 0.17);
    tl.fromTo([$('a', li), $('time', li)], { opacity: 0 }, { opacity: 1, duration: 0.05 }, at + 0.19);
  });
  // 終わりのグレーの面が下から入り、年表を上へ押し出す
  tl.to([$('.title', last), $('.year', last)], { y: () => -FAR(), duration: 0.3, ease: 'power2.inOut' }, up);
  tl.fromTo($('.end', last), { y: () => FAR() }, { y: 0, duration: 0.3, ease: 'power2.inOut' }, up);

  // スマホは止まる場面の間隔をそろえるため、スクロールと動きを自前でつなぐ
  if (touch) {
    const settle = (s: ScrollTrigger) => { gsap.killTweensOf(tl); tl.time(timeAt(s.progress * length)); };
    // 画面の大きさが変わったら、GSAPの invalidateOnRefresh と同じ手順で、測り直してはじめの状態を当て直す
    const measure = () => {
      gsap.killTweensOf(tl);
      tl.revert({ kill: false } as never).invalidate();
      tl.getChildren(true, true, false).forEach((t) => t.vars.immediateRender && t.render(0, true, true));
    };
    ScrollTrigger.create({ ...range, onRefreshInit: measure, onRefresh: settle });
  }

  // ---------- 操作 ----------
  const to = (p: number) => window.scrollTo({ top: pos(p)(), behavior: 'smooth' });
  const jump = (i: number) => to(starts[i] + WORK.read);
  const off = new AbortController();
  const on = (el: Element, type: string, fn: (e: Event) => void) => el.addEventListener(type, fn, { signal: off.signal });
  slots.forEach((s, i) => on($('button', s), 'click', () => {
    if (!shelf.classList.contains('placed')) return jump(i);
    location.href = $<HTMLAnchorElement>('.more', works[i]).href;
  }));
  const focusTo = (el: Element, p: number) => on(el, 'focus', () => el.matches(':focus-visible') && to(p));
  $$<HTMLAnchorElement>('.year a', last).forEach((a) => {
    focusTo(a, T + LINED.at);
    on($('.spot', a.parentElement!), 'click', () => { location.href = a.href; });
  });
  focusTo($('.end .more', last), T + LINED.end);
  works.slice(0, slots.length).forEach((w, i) => on($('.more', w), 'focus', (e) => (e.target as HTMLElement).matches(':focus-visible') && jump(i)));
  on($('.hint'), 'click', (e) => { e.preventDefault(); to(LIST.hold); });
  $$('a', overview).forEach((a, i) => {
    on(a, 'click', (e) => { e.preventDefault(); jump(i); });
    focusTo(a, LIST.hold);
  });
  // 押した作品の画面だけに名前を付け、詳細ページの画面へ広がるようにつなぐ（広げるのはブラウザ）
  const name = (w?: Element) => works.forEach((x) => $('.screen', x)?.style.setProperty('view-transition-name', x === w ? 'screen' : 'none'));
  on(document.documentElement, 'click', (e) => name((e.target as Element).closest('.more')?.closest('.work') ?? undefined));
  // 詳細ページから「/#作品」「/#products」で来たときは、その場面から始める
  const from = location.hash.slice(1);
  const k = slots.findIndex((x) => x.dataset.slug === from);
  const goal = from === 'products' ? LIST.hold : k >= 0 ? starts[k] + WORK.read : 0;
  if (goal) requestAnimationFrame(() => {
    window.scrollTo({ top: pos(goal)(), behavior: 'instant' });
    if (touch) tl.time(goal); // 途中の場面を早送りで見せない
  });
  const relayout = () => { if (!intro.isActive()) place(); };
  ScrollTrigger.addEventListener('refreshInit', relayout);

  return () => {
    off.abort();
    ScrollTrigger.removeEventListener('refreshInit', relayout);
    clones.forEach((c) => c.remove());
    stops.forEach((el) => el.remove());
    techs.forEach((l) => l.removeAttribute('style'));
    works.forEach((w) => w.classList.remove('on'));
    track.style.height = '';
    root.classList.remove('motion', 'snap');
  };
});
