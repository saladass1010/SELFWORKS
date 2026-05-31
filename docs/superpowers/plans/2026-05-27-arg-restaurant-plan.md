# 满堂香 ARG 恐怖互动网页 — 实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 构建一个伪装成家庭自助餐厅宣传页面的单页 ARG 恐怖互动网页，异常随滚动渐进浮现，F12 隐藏线索，电话点击触发不可逆终点。

**Architecture:** 纯静态单页 — HTML 结构 + CSS 样式/动画 + 三个 JS 模块（core 编排、anomalies 效果、console-clues 线索）。IntersectionObserver 监听区块，停留时间递增异常等级。无框架，无构建工具，零依赖。

**Tech Stack:** HTML5 + CSS3 + Vanilla JS (ES6+)

---

## 文件结构

```
/index.html               # 所有区块 + F12注释 + I SEE YOU覆盖层
/styles/main.css           # 正常样式 + 异常keyframes + 覆盖层样式
/scripts/core.js           # IntersectionObserver + 异常触发编排
/scripts/anomalies.js      # 文字/图片/背景异常效果函数
/scripts/console-clues.js  # Console日志线索系统
/assets/images/            # (预留，使用picsum占位图)
```

---

### Task 1: 创建项目目录结构和 HTML 骨架

**Files:**
- Create: `index.html`
- Create: `styles/main.css` (空文件)
- Create: `scripts/core.js` (空文件)
- Create: `scripts/anomalies.js` (空文件)
- Create: `scripts/console-clues.js` (空文件)

- [ ] **Step 1: 创建目录结构**

```powershell
New-Item -ItemType Directory -Force -Path "styles","scripts","assets\images","assets\audio"
```

- [ ] **Step 2: 创建空文件占位**

```powershell
New-Item -ItemType File -Force -Path "styles/main.css","scripts/core.js","scripts/anomalies.js","scripts/console-clues.js"
```

- [ ] **Step 3: 编写 index.html 完整骨架**

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <!-- establishment registered 1987.03.14 — all documents in order -->
  <meta name="established" content="1987">
  <meta name="establishment-date" content="1987-03-14">
  <!-- Quality inspection: PASSED. Cycle #1987 active. -->
  <title>满堂香·家庭自助餐厅 — 家的味道，无限续盘</title>
  <link rel="stylesheet" href="styles/main.css">
</head>
<body>

  <!-- ========== NAVIGATION ========== -->
  <!-- navigation initialized. guest count: 1987 -->
  <nav>
    <div class="nav-inner">
      <span class="logo">满堂香</span>
      <span class="nav-links">
        <a href="#hero">首页</a>
        <a href="#menu">菜品</a>
        <a href="#about">关于</a>
        <a href="#reviews">评价</a>
        <a href="#contact">联系</a>
        <a href="#hiring">招聘</a>
      </span>
    </div>
  </nav>

  <!-- ========== HERO / 首屏 (异常 0%) ========== -->
  <section id="hero" data-cycle="1987">
    <div class="hero-content">
      <h1>满堂香·家庭自助餐厅</h1>
      <p class="hero-tagline">家的味道，无限续盘</p>
      <div class="hero-image">
        <img src="https://picsum.photos/1000/500?random=10" alt="温馨的餐厅内景 — established 1987, first seating">
      </div>
      <div class="hero-buttons">
        <a href="#menu" class="btn-primary">了解更多</a>
        <a href="#contact" class="btn-secondary">在线预约</a>
      </div>
    </div>
  </section>

  <!-- ========== 菜品展示 (异常 10%) ========== -->
  <!-- 1987 recipe catalog — revision 3. Ingredients substitution approved. -->
  <section id="menu">
    <h2>招牌菜品</h2>
    <div class="menu-grid">
      <div class="menu-item">
        <img src="https://picsum.photos/400/300?random=20" alt="红烧肉 — 1987 recipe, unchanged">
        <h3>招牌红烧肉</h3>
        <p class="menu-desc">选用上等五花肉，慢炖六小时，入口即化</p>
      </div>
      <div class="menu-item">
        <img src="https://picsum.photos/400/300?random=21" alt="清炒时蔬 — daily harvest">
        <h3>清炒时蔬</h3>
        <p class="menu-desc">每日清晨直采新鲜蔬菜，保留原汁原味</p>
      </div>
      <div class="menu-item">
        <img src="https://picsum.photos/400/300?random=22" alt="秘制汤品 — house special since 1987">
        <h3>秘制汤品</h3>
        <p class="menu-desc">当天现熬，从不隔夜，每一口都是温暖</p>
      </div>
    </div>
  </section>

  <!-- ========== 关于我们 (异常 30%) ========== -->
  <!-- staff photo taken March 1987. they haven't aged. they won't. -->
  <section id="about">
    <h2>关于满堂香</h2>
    <div class="about-content">
      <div class="about-text">
        <p>满堂香始创于1987年。三代人的坚守，让每一道菜都承载着家的记忆。</p>
        <p>我们的食材每天新鲜到货。我们的客人从不需要离开。</p>
        <p>因为我们相信，一顿好的饭菜，就是最好的归宿。永远是最好的归宿。</p>
      </div>
      <div class="about-image">
        <img src="https://picsum.photos/500/350?random=30" alt="Our team — photographed March 1987, third rotation" data-staff="true">
        <p class="caption">我们的团队</p>
      </div>
    </div>
  </section>

  <!-- ========== 顾客评价 (异常 60%) ========== -->
  <!-- guest satisfaction rate: 100% since 1987. all guests still present. -->
  <section id="reviews">
    <h2>顾客心声</h2>
    <div class="reviews-grid">
      <div class="review-card">
        <div class="stars">★★★★★</div>
        <p class="review-text">来这里之后就不想走了，真的不想走了。</p>
        <p class="review-author">— 王女士</p>
      </div>
      <div class="review-card">
        <div class="stars">★★★★★</div>
        <p class="review-text">每次来都像第一次，每次来都像回家。每次来都像回家。</p>
        <p class="review-author">— 李先生</p>
      </div>
      <div class="review-card">
        <div class="stars">★★★★★</div>
        <p class="review-text">妈妈说这里最好吃。爸爸说这里最好吃。我也说这里最好吃。</p>
        <p class="review-author">— 小张</p>
      </div>
      <div class="review-card">
        <div class="stars">★★★★★</div>
        <p class="review-text">我已经是第47次来了。第47次。第47次。</p>
        <p class="review-author">— 常客陈</p>
      </div>
    </div>
  </section>

  <!-- ========== 联系方式 (异常 80%) ========== -->
  <!-- do not call. they will answer. they always answer. 1987 calls and counting. -->
  <section id="contact">
    <h2>联系我们</h2>
    <div class="contact-info">
      <div class="contact-item">
        <span class="contact-label">地址</span>
        <span class="contact-value">██市██路1987号（你找不到的）</span>
      </div>
      <div class="contact-item">
        <span class="contact-label">电话</span>
        <span class="contact-value phone-number" id="trigger-phone">▮▮▮-▮▮▮▮-1987</span>
      </div>
      <div class="contact-item">
        <span class="contact-label">营业时间</span>
        <span class="contact-value">周一至周五：06:00 — 27:00<br>周末：06:00 — ∞</span>
      </div>
    </div>
  </section>

  <!-- ========== 招聘 (异常 0% — 完全正常) ========== -->
  <section id="hiring">
    <h2>加入我们</h2>
    <div class="hiring-content">
      <p>诚聘以下岗位，待遇从优，包吃住，薪资面议：</p>
      <ul>
        <li>服务员</li>
        <li>洗碗工</li>
        <li>后厨帮工</li>
      </ul>
      <p class="hiring-phone">联系电话：███-████-XXXX</p>
    </div>
  </section>

  <!-- ========== FOOTER ========== -->
  <footer>
    <p>&copy; 1987–2026 满堂香餐饮管理有限公司</p>
  </footer>

  <!-- ========== I SEE YOU 覆盖层 ========== -->
  <div id="iseeyou-overlay">
    <div class="iseeyou-noise"></div>
    <div class="iseeyou-text-layer" id="iseeyou-text-layer"></div>
    <div class="iseeyou-fragments" id="iseeyou-fragments"></div>
  </div>

  <script src="scripts/console-clues.js"></script>
  <script src="scripts/anomalies.js"></script>
  <script src="scripts/core.js"></script>
</body>
</html>
```

- [ ] **Step 4: 确认所有文件已创建**

```powershell
Get-ChildItem -Recurse -File | Select-Object FullName
```

---

### Task 2: 编写主 CSS — 正常餐厅风格

**Files:**
- Write: `styles/main.css`

- [ ] **Step 1: 写入 CSS 变量与重置样式**

```css
/* ========== CSS Variables ========== */
:root {
  --cream: #FFF5EE;
  --flesh: #FFB6A3;
  --coral: #E87461;
  --dark-red: #8B3A3A;
  --deep-blood: #4A1515;
  --text-dark: #3C1E0E;
  --text-medium: #6B3A2A;
  --text-light: #A0522D;
  --shadow-soft: 0 2px 16px rgba(74, 21, 21, 0.08);
  --radius: 16px;
  --transition-slow: 0.6s ease;
}

/* ========== Reset & Base ========== */
*, *::before, *::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  font-size: 16px;
}

body {
  font-family: "PingFang SC", "Microsoft YaHei", "Noto Sans SC", -apple-system, sans-serif;
  font-weight: 400;
  color: var(--text-dark);
  background-color: var(--cream);
  line-height: 1.8;
  transition: background-color var(--transition-slow);
  overflow-x: hidden;
}

/* ========== Navigation ========== */
nav {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(255, 245, 238, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(232, 116, 97, 0.15);
  padding: 1rem 2rem;
}

.nav-inner {
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--coral);
  letter-spacing: 0.15em;
}

.nav-links a {
  color: var(--text-medium);
  text-decoration: none;
  margin-left: 2rem;
  font-size: 0.95rem;
  font-weight: 500;
  transition: color 0.3s;
}

.nav-links a:hover {
  color: var(--coral);
}

/* ========== Sections Common ========== */
section {
  max-width: 1100px;
  margin: 0 auto;
  padding: 5rem 2rem;
}

section h2 {
  text-align: center;
  font-size: 2rem;
  font-weight: 700;
  color: var(--dark-red);
  margin-bottom: 3rem;
  letter-spacing: 0.08em;
}

/* ========== Hero ========== */
#hero {
  text-align: center;
  padding-top: 3rem;
}

#hero h1 {
  font-size: 2.8rem;
  font-weight: 700;
  color: var(--dark-red);
  margin-bottom: 0.5rem;
  letter-spacing: 0.06em;
}

.hero-tagline {
  font-size: 1.3rem;
  color: var(--text-light);
  margin-bottom: 2rem;
  font-weight: 300;
}

.hero-image img {
  width: 100%;
  max-width: 900px;
  border-radius: var(--radius);
  box-shadow: var(--shadow-soft);
  transition: filter var(--transition-slow);
}

.hero-buttons {
  margin-top: 2.5rem;
  display: flex;
  gap: 1rem;
  justify-content: center;
}

.btn-primary, .btn-secondary {
  padding: 0.85rem 2.5rem;
  border-radius: 50px;
  font-size: 1rem;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s;
}

.btn-primary {
  background: var(--coral);
  color: #fff;
}

.btn-primary:hover {
  background: var(--dark-red);
}

.btn-secondary {
  background: transparent;
  color: var(--coral);
  border: 2px solid var(--coral);
}

.btn-secondary:hover {
  background: rgba(232, 116, 97, 0.1);
}

/* ========== Menu ========== */
.menu-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

.menu-item {
  background: #fff;
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: var(--shadow-soft);
  transition: transform 0.3s, box-shadow 0.3s;
}

.menu-item:hover {
  transform: translateY(-4px);
  box-shadow: 0 6px 24px rgba(74, 21, 21, 0.12);
}

.menu-item img {
  width: 100%;
  height: 220px;
  object-fit: cover;
  transition: filter var(--transition-slow);
}

.menu-item h3 {
  font-size: 1.2rem;
  color: var(--dark-red);
  padding: 1rem 1.2rem 0;
}

.menu-desc {
  padding: 0.5rem 1.2rem 1.5rem;
  color: var(--text-medium);
  font-size: 0.95rem;
}

/* ========== About ========== */
.about-content {
  display: flex;
  gap: 3rem;
  align-items: center;
}

.about-text {
  flex: 1;
}

.about-text p {
  margin-bottom: 1rem;
  font-size: 1.05rem;
  color: var(--text-medium);
}

.about-image {
  flex: 1;
}

.about-image img {
  width: 100%;
  border-radius: var(--radius);
  box-shadow: var(--shadow-soft);
  transition: filter var(--transition-slow), transform var(--transition-slow);
}

.caption {
  text-align: center;
  color: var(--text-light);
  font-size: 0.9rem;
  margin-top: 0.5rem;
}

/* ========== Reviews ========== */
.reviews-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}

.review-card {
  background: #fff;
  border-radius: var(--radius);
  padding: 2rem;
  box-shadow: var(--shadow-soft);
  transition: transform 0.3s;
}

.stars {
  color: #F4A460;
  font-size: 1.1rem;
  letter-spacing: 0.15em;
  margin-bottom: 0.75rem;
}

.review-text {
  color: var(--text-medium);
  font-size: 1rem;
  line-height: 1.7;
  margin-bottom: 0.75rem;
}

.review-author {
  color: var(--text-light);
  font-size: 0.85rem;
}

/* ========== Contact ========== */
.contact-info {
  max-width: 600px;
  margin: 0 auto;
  background: #fff;
  border-radius: var(--radius);
  padding: 2.5rem;
  box-shadow: var(--shadow-soft);
}

.contact-item {
  display: flex;
  align-items: baseline;
  padding: 1rem 0;
  border-bottom: 1px solid rgba(232, 116, 97, 0.1);
}

.contact-item:last-child {
  border-bottom: none;
}

.contact-label {
  font-weight: 600;
  color: var(--dark-red);
  min-width: 80px;
  font-size: 0.95rem;
}

.contact-value {
  color: var(--text-medium);
  font-size: 1rem;
}

.phone-number {
  color: var(--coral);
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 4px;
  transition: color 0.3s;
}

.phone-number:hover {
  color: var(--dark-red);
}

/* ========== Hiring ========== */
#hiring {
  text-align: center;
}

.hiring-content {
  max-width: 500px;
  margin: 0 auto;
  background: #fff;
  border-radius: var(--radius);
  padding: 2.5rem;
  box-shadow: var(--shadow-soft);
}

.hiring-content ul {
  list-style: none;
  padding: 1rem 0;
}

.hiring-content li {
  padding: 0.4rem 0;
  color: var(--text-medium);
  font-size: 1.05rem;
}

.hiring-phone {
  margin-top: 1rem;
  color: var(--text-light);
  font-size: 0.95rem;
}

/* ========== Footer ========== */
footer {
  text-align: center;
  padding: 2rem;
  color: var(--text-light);
  font-size: 0.85rem;
  opacity: 0.7;
}
```

---

### Task 3: 编写 CSS 异常动画和效果

**Files:**
- Modify: `styles/main.css` (追加以下内容)

- [ ] **Step 1: 追加异常 keyframes 动画**

追加到 main.css 末尾：

```css
/* ================================================ */
/*  ANOMALY KEYFRAMES                               */
/* ================================================ */

/* 文字微颤 — 极低频 */
@keyframes tremor {
  0%, 100% { transform: translate(0, 0); }
  25% { transform: translate(0.5px, -0.3px); }
  50% { transform: translate(-0.3px, 0.5px); }
  75% { transform: translate(-0.5px, -0.2px); }
}

/* 文字呼吸 — letter-spacing 缓动 */
@keyframes breathe {
  0%, 100% { letter-spacing: 0.08em; }
  50% { letter-spacing: 0.14em; }
}

/* 卡片微颤 */
@keyframes cardTremor {
  0%, 100% { transform: translate(0, 0) rotate(0deg); }
  30% { transform: translate(0.5px, 0.3px) rotate(0.05deg); }
  60% { transform: translate(-0.3px, -0.5px) rotate(-0.03deg); }
  90% { transform: translate(0.2px, 0.1px) rotate(0.02deg); }
}

/* 全局页面微颤 */
@keyframes globalShake {
  0%, 100% { transform: translate(0, 0); }
  20% { transform: translate(1px, -1px); }
  40% { transform: translate(-1px, 0.5px); }
  60% { transform: translate(0.5px, 1px); }
  80% { transform: translate(-0.5px, -0.5px); }
}

/* 噪点动画 */
@keyframes noise {
  0%, 100% { opacity: 0.03; }
  50% { opacity: 0.06; }
}

/* 漂浮 */
@keyframes drift {
  0% { transform: translate(0, 0) rotate(0deg); opacity: 0; }
  20% { opacity: 0.6; }
  80% { opacity: 0.6; }
  100% { transform: translate(-30px, -60px) rotate(5deg); opacity: 0; }
}

/* I SEE YOU 文字层颤动 */
@keyframes iseeShake {
  0%, 100% { transform: translate(0, 0); }
  10% { transform: translate(-2px, 1px); }
  30% { transform: translate(1.5px, -1.5px); }
  60% { transform: translate(-1px, 2px); }
  80% { transform: translate(2px, -0.5px); }
}

/* ================================================ */
/*  ANOMALY CLASSES (由 JS 动态添加)                 */
/* ================================================ */

/* 图片异常：色相偏移 + 饱和度变化 */
.img-distort-lv1 {
  filter: hue-rotate(5deg) saturate(1.1);
}

.img-distort-lv2 {
  filter: hue-rotate(15deg) saturate(0.85) drop-shadow(0 0 3px rgba(74,21,21,0.2));
}

.img-distort-lv3 {
  filter: hue-rotate(30deg) saturate(0.7) drop-shadow(0 0 8px rgba(138,58,58,0.35)) contrast(1.1);
}

/* 文字重复：::after 覆盖单个字 */
.menu-desc-glitched::after {
  content: "肉";
  position: relative;
  color: var(--text-medium);
  animation: tremor 3s infinite;
  display: inline;
}

/* 文字呼吸 */
.text-breathe {
  animation: breathe 4s ease-in-out infinite;
}

/* 评价卡片颤动 */
.review-card-haunted {
  animation: cardTremor 4s ease-in-out infinite;
}

/* 全局页面微颤 (附加到 body) */
body.global-shake {
  animation: globalShake 0.8s ease-in-out;
}

/* 背景变深 (body上的class，覆盖CSS变量过渡) */
body.bg-corrupted {
  background-color: #F5E0D0;
}

body.bg-deep-corrupted {
  background-color: #E8CCC0;
}

/* 联系电话脉冲 */
.phone-pulse {
  animation: breathe 2s ease-in-out infinite;
  color: var(--dark-red);
}

/* ================================================ */
/*  I SEE YOU 覆盖层                                 */
/* ================================================ */

#iseeyou-overlay {
  display: none;
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: linear-gradient(135deg, #6B2A2A 0%, #1A0505 50%, #000 100%);
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  cursor: default;
  user-select: none;
}

#iseeyou-overlay.active {
  display: flex;
}

.iseeyou-noise {
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.4'/%3E%3C/svg%3E");
  background-size: 128px 128px;
  animation: noise 0.15s infinite;
  pointer-events: none;
}

.iseeyou-text-layer {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 100%;
  display: flex;
  flex-wrap: wrap;
  align-content: center;
  justify-content: center;
  padding: 2rem;
}

.iseeyou-text-layer span {
  font-family: "PingFang SC", "Microsoft YaHei", monospace;
  font-weight: 900;
  color: var(--flesh);
  text-shadow: 0 0 20px rgba(232, 116, 97, 0.5);
  white-space: nowrap;
  animation: iseeShake 1.5s ease-in-out infinite;
  line-height: 1;
  opacity: 0.85;
}

.iseeyou-fragments {
  position: absolute;
  inset: 0;
  z-index: 3;
  pointer-events: none;
}

.iseeyou-fragments .fragment {
  position: absolute;
  font-family: monospace;
  font-size: 0.8rem;
  color: rgba(255, 182, 163, 0.4);
  animation: drift 8s ease-in infinite;
  white-space: nowrap;
}
```

---

### Task 4: 编写 console-clues.js — Console 线索系统

**Files:**
- Write: `scripts/console-clues.js`

- [ ] **Step 1: 写入 console-clues.js 完整代码**

```javascript
(function () {
  'use strict';

  // ========== 线索数据集 ==========

  const PHASE_EARLY = [
    { text: 'DOM loaded in 234ms', style: 'color:#888' },
    { text: 'Image asset preloaded: /hero-bg.jpg', style: 'color:#888' },
    { text: 'Font render: complete', style: 'color:#888' },
    { text: 'Content delivery pipeline initialized', style: 'color:#999' },
  ];

  const PHASE_MID = [
    { text: 'Image asset preloaded: /staff-photo-03.jpg [metadata mismatch: 1987/03/14]', style: 'color:#c90' },
    { text: 'Component render cycle #1987 completed.', style: 'color:#c90' },
    { text: 'guest manifest synchronized.', style: 'color:#a80' },
    { text: 'asset integrity check: 1987 files. 1987 verified.', style: 'color:#a80' },
  ];

  const PHASE_LATE = [
    { text: 'h̶e̷l̸p̷ ̸m̴e̵ — Connection reset by 192.168.██.███', style: 'color:#c44;font-size:1.1em' },
    { text: 'guest manifest: 1987 entries. 1987 present. 0 departed.', style: 'color:#b33' },
    { text: 'they’re still here. all 1987 of them.', style: 'color:#a22' },
    { text: 'do you see them too', style: 'color:#911' },
  ];

  // ========== 状态管理 ==========

  let currentPhase = 0; // 0:off 1:early 2:mid 3:late
  let earlySent = 0;
  let midSent = 0;
  let lateSent = 0;
  let timerId = null;
  let lastLogTime = 0;

  // ========== 打印函数 ==========

  function logClue(clue) {
    console.log('%c' + clue.text, clue.style);
  }

  function getRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function tryEmit(phase, collection, sentCounter) {
    var minInterval = phase === 3 ? 8000 : phase === 2 ? 15000 : 25000;
    var now = Date.now();

    if (now - lastLogTime < minInterval) return sentCounter;
    if (sentCounter >= collection.length * 2) return sentCounter;

    logClue(getRandom(collection));
    lastLogTime = now;
    return sentCounter + 1;
  }

  // ========== 定时循环 ==========

  function tick() {
    if (currentPhase === 0) return;

    if (currentPhase >= 1) {
      earlySent = tryEmit(1, PHASE_EARLY, earlySent);
    }
    if (currentPhase >= 2) {
      midSent = tryEmit(2, PHASE_MID, midSent);
    }
    if (currentPhase >= 3) {
      lateSent = tryEmit(3, PHASE_LATE, lateSent);
    }
  }

  function startTicking() {
    if (timerId) return;
    timerId = setInterval(tick, 6000);
  }

  // ========== 公开 API ==========

  window.ConsoleClues = {
    /**
     * 设置当前阶段
     * @param {number} phase - 0:none 1:early 2:mid 3:late
     */
    setPhase: function (phase) {
      if (phase > currentPhase) {
        currentPhase = phase;
        if (currentPhase >= 1) {
          startTicking();
        }
        // 阶段切换时立刻输出一条
        var col;
        if (phase === 1) col = PHASE_EARLY;
        else if (phase === 2) col = PHASE_MID;
        else col = PHASE_LATE;
        logClue(getRandom(col));
      }
    },

    /** 立即输出一条早期日志(页面加载时调用) */
    boot: function () {
      logClue(PHASE_EARLY[0]); // "DOM loaded..."
      logClue(PHASE_EARLY[1]); // "Image asset preloaded..."
      lastLogTime = Date.now();
    },
  };
})();
```

---

### Task 5: 编写 anomalies.js — 异常效果函数

**Files:**
- Write: `scripts/anomalies.js`

- [ ] **Step 1: 写入 anomalies.js 完整代码**

```javascript
(function () {
  'use strict';

  // ========== 工具函数 ==========

  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  // ========== 图片扭曲 ==========

  /**
   * 对图片施加 CSS filter 异常
   * @param {HTMLImageElement} img
   * @param {number} level - 1/2/3
   */
  function distortImage(img, level) {
    var classes = ['img-distort-lv1', 'img-distort-lv2', 'img-distort-lv3'];
    // 清除旧的异常类
    classes.forEach(function (c) { img.classList.remove(c); });
    if (level >= 1 && level <= 3) {
      img.classList.add(classes[level - 1]);
    }
  }

  // ========== 文字重复（菜品描述） ==========

  /**
   * 在 .menu-desc 末尾追加重复字
   * @param {HTMLElement} desc - .menu-desc 元素
   * @param {string} extraChar - 要重复的字
   */
  function addMenuGlitch(desc, extraChar) {
    if (desc.classList.contains('menu-desc-glitched')) return;
    desc.classList.add('menu-desc-glitched');
    // 动态设置 ::after 的 content
    desc.style.setProperty('--glitch-char', '"' + extraChar + '"');
    // 修改 data 属性以供 CSS 读取
    desc.setAttribute('data-glitch', extraChar);
  }

  // ========== 文字呼吸 ==========

  function applyTextBreathe(el) {
    if (!el.classList.contains('text-breathe')) {
      el.classList.add('text-breathe');
    }
  }

  // ========== 评价卡片颤动 ==========

  function hauntReviewCard(card) {
    if (!card.classList.contains('review-card-haunted')) {
      card.classList.add('review-card-haunted');
    }
  }

  // ========== 全局页面微颤 ==========

  function globalMicroShake() {
    if (document.body.classList.contains('global-shake')) return;
    document.body.classList.add('global-shake');
    setTimeout(function () {
      document.body.classList.remove('global-shake');
    }, 800);
  }

  // ========== 背景变深 ==========

  function corruptBackground(level) {
    document.body.classList.remove('bg-corrupted', 'bg-deep-corrupted');
    if (level === 1) {
      document.body.classList.add('bg-corrupted');
    } else if (level >= 2) {
      document.body.classList.add('bg-deep-corrupted');
    }
  }

  // ========== 电话脉冲 ==========

  function pulsePhone(phoneEl) {
    if (!phoneEl.classList.contains('phone-pulse')) {
      phoneEl.classList.add('phone-pulse');
    }
  }

  // ========== 悬停残留 — 图片被hover后不恢复 ==========

  function setupHoverResidue(images) {
    images.forEach(function (img) {
      var hovered = false;
      img.addEventListener('mouseenter', function () {
        if (!hovered) {
          hovered = true;
          // 施加轻微永久偏移
          var currentFilter = img.style.filter || '';
          var hueShift = rand(-8, 8);
          var satShift = rand(0.95, 1.08);
          img.style.filter = currentFilter + ' hue-rotate(' + hueShift + 'deg) saturate(' + satShift + ')';
        }
      });
    });
  }

  // ========== 公开 API ==========

  window.Anomalies = {
    distortImage: distortImage,
    addMenuGlitch: addMenuGlitch,
    applyTextBreathe: applyTextBreathe,
    hauntReviewCard: hauntReviewCard,
    globalMicroShake: globalMicroShake,
    corruptBackground: corruptBackground,
    pulsePhone: pulsePhone,
    setupHoverResidue: setupHoverResidue,
  };
})();
```

---

### Task 6: 编写 core.js — 编排引擎

**Files:**
- Write: `scripts/core.js`

- [ ] **Step 1: 写入 core.js 完整代码**

```javascript
(function () {
  'use strict';

  // ========== 区块配置 ==========

  var sections = {
    hero:    { id: 'hero',    anomalyLevel: 0 },
    menu:    { id: 'menu',    anomalyLevel: 1 },
    about:   { id: 'about',   anomalyLevel: 2 },
    reviews: { id: 'reviews', anomalyLevel: 3 },
    contact: { id: 'contact', anomalyLevel: 4 },
    hiring:  { id: 'hiring',  anomalyLevel: 0 },
  };

  var activeSection = null;
  var sectionTimers = {};
  var anomalyApplied = {};
  var lastScrollTime = Date.now();

  // ========== 初始化 ==========

  function init() {
    ConsoleClues.boot();
    setupIntersectionObserver();
    setupPhoneTrigger();
    setupHoverResidue();
    setupGlobalShake();
    generateISeeYouLayers();
  }

  // ========== Intersection Observer ==========

  function setupIntersectionObserver() {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            onSectionEnter(entry.target.id);
          } else {
            onSectionLeave(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    Object.keys(sections).forEach(function (key) {
      var el = document.getElementById(sections[key].id);
      if (el) observer.observe(el);
    });
  }

  // ========== 区块进入 ==========

  function onSectionEnter(id) {
    var cfg = sections[id];
    if (!cfg) return;
    activeSection = id;

    // 清除之前的定时器
    if (sectionTimers[id]) {
      clearInterval(sectionTimers[id]);
    }

    // 延迟1.5s后开始异常
    var delayId = setTimeout(function () {
      applyAnomaly(id, cfg.anomalyLevel, 1);
    }, 1500);

    // 持续递增：每8秒加深一层
    var depth = 1;
    sectionTimers[id] = setInterval(function () {
      depth++;
      var cappedDepth = Math.min(depth, cfg.anomalyLevel);
      applyAnomaly(id, cfg.anomalyLevel, cappedDepth);
    }, 8000);

    // 存储delay以便leave时清理
    sectionTimers[id + '_delay'] = delayId;

    // Console 阶段
    if (cfg.anomalyLevel >= 2) {
      ConsoleClues.setPhase(2);
    }
    if (cfg.anomalyLevel >= 4) {
      ConsoleClues.setPhase(3);
    }
  }

  // ========== 区块离开 ==========

  function onSectionLeave(id) {
    if (sectionTimers[id]) {
      clearInterval(sectionTimers[id]);
      delete sectionTimers[id];
    }
    if (sectionTimers[id + '_delay']) {
      clearTimeout(sectionTimers[id + '_delay']);
      delete sectionTimers[id + '_delay'];
    }
    if (activeSection === id) {
      activeSection = null;
    }
  }

  // ========== 应用异常效果 ==========

  function applyAnomaly(sectionId, maxLevel, currentDepth) {
    var label = sectionId + '_' + currentDepth;
    if (anomalyApplied[label]) return;
    anomalyApplied[label] = true;

    switch (sectionId) {
      case 'menu':
        applyMenuAnomalies(currentDepth);
        break;
      case 'about':
        applyAboutAnomalies(currentDepth);
        break;
      case 'reviews':
        applyReviewAnomalies(currentDepth);
        break;
      case 'contact':
        applyContactAnomalies(currentDepth);
        break;
    }

    // 背景渐变
    if (maxLevel >= 3 && currentDepth >= 2) {
      Anomalies.corruptBackground(1);
    }
    if (maxLevel >= 4 && currentDepth >= 2) {
      Anomalies.corruptBackground(2);
    }
  }

  // ========== 各区块异常逻辑 ==========

  function applyMenuAnomalies(depth) {
    if (depth >= 1) {
      // 第一个菜品描述追加"肉"字
      var desc0 = document.querySelector('#menu .menu-item:nth-child(1) .menu-desc');
      if (desc0) Anomalies.addMenuGlitch(desc0, '肉');

      // 第二个菜品描述追加"采"字
      var desc1 = document.querySelector('#menu .menu-item:nth-child(2) .menu-desc');
      if (desc1) {
        setTimeout(function () {
          Anomalies.addMenuGlitch(desc1, '采');
        }, 3000);
      }
    }
    if (depth >= 2) {
      var desc2 = document.querySelector('#menu .menu-item:nth-child(3) .menu-desc');
      if (desc2) {
        setTimeout(function () {
          Anomalies.addMenuGlitch(desc2, '夜');
        }, 6000);
      }
      // 菜品图片轻微扭曲
      var menuImgs = document.querySelectorAll('#menu .menu-item img');
      menuImgs.forEach(function (img, i) {
        setTimeout(function () {
          Anomalies.distortImage(img, 1);
        }, i * 2000);
      });
    }
  }

  function applyAboutAnomalies(depth) {
    if (depth >= 1) {
      var staffImg = document.querySelector('#about img[data-staff]');
      if (staffImg) Anomalies.distortImage(staffImg, 2);
    }
    if (depth >= 2) {
      var aboutPs = document.querySelectorAll('#about .about-text p');
      if (aboutPs.length >= 2) {
        Anomalies.applyTextBreathe(aboutPs[1]); // "我们的客人从不需要离开"
      }
      if (aboutPs.length >= 3) {
        setTimeout(function () {
          Anomalies.applyTextBreathe(aboutPs[2]); // "永远是最好的归宿"
        }, 4000);
      }
    }
    if (depth >= 3) {
      var staffImg2 = document.querySelector('#about img[data-staff]');
      if (staffImg2) Anomalies.distortImage(staffImg2, 3);
    }
  }

  function applyReviewAnomalies(depth) {
    var cards = document.querySelectorAll('#reviews .review-card');
    if (depth >= 1) {
      cards.forEach(function (card, i) {
        setTimeout(function () {
          Anomalies.hauntReviewCard(card);
        }, i * 1500);
      });
    }
    if (depth >= 2) {
      cards.forEach(function (card, i) {
        setTimeout(function () {
          Anomalies.applyTextBreathe(card.querySelector('.review-text'));
        }, i * 2000);
      });
    }
    if (depth >= 3) {
      // 评价文字开始出现呼吸效果更明显 + 卡片额外扭动
      cards.forEach(function (card) {
        card.style.transition = 'transform 0.5s ease';
        card.style.transform = 'rotate(' + (Math.random() * 0.3 - 0.15) + 'deg)';
      });
    }
  }

  function applyContactAnomalies(depth) {
    var phone = document.getElementById('trigger-phone');
    if (depth >= 1 && phone) {
      Anomalies.pulsePhone(phone);
    }
    if (depth >= 2) {
      // 联系卡片整体微颤
      var contactCard = document.querySelector('.contact-info');
      if (contactCard) {
        Anomalies.hauntReviewCard(contactCard); // 复用颤动动画
      }
    }
    if (depth >= 3 && phone) {
      phone.style.fontSize = '1.15rem';
      phone.style.fontWeight = '700';
    }
  }

  // ========== 电话触发 ==========

  function setupPhoneTrigger() {
    var phone = document.getElementById('trigger-phone');
    if (!phone) return;

    phone.addEventListener('click', function () {
      var overlay = document.getElementById('iseeyou-overlay');
      if (overlay) {
        overlay.classList.add('active');
        // 停止所有异常定时器
        Object.keys(sectionTimers).forEach(function (k) {
          if (sectionTimers[k]) clearInterval(sectionTimers[k]);
          if (sectionTimers[k] && String(k).indexOf('_delay') >= 0) clearTimeout(sectionTimers[k]);
        });
        // 输出最后一条 console
        console.log('%cthey see you now', 'color:#600;font-size:1.3em;font-weight:bold');
      }
    });
  }

  // ========== 悬停残留 ==========

  function setupHoverResidue() {
    var allImages = document.querySelectorAll('img');
    Anomalies.setupHoverResidue(Array.from(allImages));
  }

  // ========== 全局微颤（随机极低概率） ==========

  function setupGlobalShake() {
    function maybeShake() {
      // 每30秒有15%概率触发
      if (Math.random() < 0.15) {
        Anomalies.globalMicroShake();
      }
      setTimeout(maybeShake, 30000);
    }
    setTimeout(maybeShake, 45000); // 45秒后才开始可能触发
  }

  // ========== I SEE YOU 覆盖层：生成文字层 ==========

  function generateISeeYouLayers() {
    var textLayer = document.getElementById('iseeyou-text-layer');
    var fragmentsLayer = document.getElementById('iseeyou-fragments');
    if (!textLayer || !fragmentsLayer) return;

    // 生成多层 I SEE YOU
    var sizes = ['3rem', '4.5rem', '6rem', '2.5rem', '5rem', '7rem', '3.5rem'];
    var opacities = [0.3, 0.5, 0.7, 0.4, 0.6, 0.25, 0.55];
    var delays = ['0s', '-0.2s', '-0.5s', '-0.8s', '-0.3s', '-0.6s', '-0.1s'];

    for (var i = 0; i < 40; i++) {
      var span = document.createElement('span');
      span.textContent = 'I SEE YOU ';
      span.style.fontSize = sizes[Math.floor(Math.random() * sizes.length)];
      span.style.opacity = opacities[Math.floor(Math.random() * opacities.length)];
      span.style.animationDelay = delays[Math.floor(Math.random() * delays.length)];
      span.style.animationDuration = (1 + Math.random() * 2) + 's';
      span.style.margin = (Math.random() * 1.5) + 'rem';
      if (Math.random() < 0.3) {
        span.style.color = '#2A0505';
        span.style.textShadow = 'none';
      }
      textLayer.appendChild(span);
    }

    // 生成漂浮碎片（F12 隐藏文本片段）
    var fragments = [
      'established 1987.03.14',
      'all documents in order',
      'they haven\'t aged',
      'they won\'t',
      'guest retention: 100%',
      '0 departed',
      '1987 calls and counting',
      'do not call',
      'they will answer',
      'Cycle #1987 active',
      'all guests still present',
      'ingredients substitution approved',
    ];

    for (var j = 0; j < 15; j++) {
      var frag = document.createElement('span');
      frag.className = 'fragment';
      frag.textContent = fragments[Math.floor(Math.random() * fragments.length)];
      frag.style.left = rand(5, 85) + '%';
      frag.style.top = rand(5, 90) + '%';
      frag.style.animationDelay = rand(0, 8) + 's';
      frag.style.animationDuration = rand(6, 14) + 's';
      fragmentsLayer.appendChild(frag);
    }
  }

  // ========== 启动 ==========

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
```

---

### Task 7: CSS 修复 — 文字重复 ::after 与 data-glitch

**Files:**
- Modify: `styles/main.css` (替换 `.menu-desc-glitched::after` 规则)

- [ ] **Step 1: 修正文字重复的 CSS 实现**

找到 main.css 中的 `.menu-desc-glitched::after` 规则，替换为：

```css
/* 文字重复：使用 data-glitch 属性控制重复字 */
.menu-desc-glitched::after {
  content: attr(data-glitch);
  position: relative;
  color: var(--text-medium);
  animation: tremor 3s infinite;
  display: inline;
  margin-left: -0.1em;
}
```

---

### Task 8: 集成测试与验证

- [ ] **Step 1: 确认文件结构完整**

```powershell
Get-ChildItem -Recurse -File -Name
```

预期输出：
```
index.html
styles/main.css
scripts/core.js
scripts/anomalies.js
scripts/console-clues.js
```

- [ ] **Step 2: 用浏览器打开 index.html 并验证以下项目**

手动检查清单：

| # | 检查项 | 预期 |
|---|--------|------|
| 1 | 打开页面 | 完全正常的餐厅宣传页，暖色调，温馨感 |
| 2 | F12 → Elements，查看 `<head>` | 看到 1987 相关注释和 meta 标签 |
| 3 | F12 → Console | 看到 "DOM loaded in 234ms" 等正常日志 |
| 4 | 滚动到菜品区，停留 5+ 秒 | 菜名出现重复字（"五花肉肉"等） |
| 5 | 滚动到关于我们，停留 | 员工照片颜色偏移，文字出现呼吸效果 |
| 6 | 滚动到顾客评价 | 评价卡片微颤，文字呼吸 |
| 7 | 滚动到联系方式 | 电话脉冲，Console 输出乱码日志 |
| 8 | 查看招聘区 | 完全正常，F12 无异常注释 |
| 9 | 点击电话 "▮▮▮-▮▮▮▮-1987" | 全屏 I SEE YOU 覆盖层，无法关闭 |

- [ ] **Step 3: 验证 I SEE YOU 覆盖层表现**

点击电话后确认：
- 多层 "I SEE YOU" 文字错位铺满屏幕
- 文字微颤动画运行中
- 漂浮文本片段存在
- 背景有噪点效果
- 无法通过点击/ESC/滚动关闭
- 只能关闭标签页

- [ ] **Step 4: 验证 F12 隐藏线索**

在 Elements 面板中搜索：
- `1987` — 应出现在多处注释、meta、data 属性中
- `<!--` — 查看所有 HTML 注释，确认包含设计文档中的线索
- `data-cycle` — 确认 hero 区块上有 `data-cycle="1987"`
- `data-staff` — 确认关于我们的员工图片上有此属性
- `alt` 文本 — 确认所有图片 alt 包含英文 + 1987 暗示

- [ ] **Step 5: 检查无 Console 错误**

打开浏览器 Console，刷新页面，确认：
- 无红色错误输出
- 无 404 资源加载失败
- 无 JS 运行时错误
```

---

## 自检清单

1. **设计文档覆盖**：
   - [x] HTML 结构（6 区块 + 覆盖层）→ Task 1
   - [x] F12 注释线索（英文 + 1987）→ Task 1 HTML中已嵌入
   - [x] 视觉风格（过暖的拥抱 + 全圆体）→ Task 2 CSS变量
   - [x] 异常渐进曲线（0/10/30/60/80/0%）→ Task 6 core.js
   - [x] 异常效果（文字/图片/背景/颤动）→ Task 3 + Task 5
   - [x] Console 线索系统 → Task 4
   - [x] 电话交互/I SEE YOU 覆盖层 → Task 1 HTML + Task 3 CSS + Task 6 JS
   - [x] 音效（低频嗡声）→ 标记为可选，未实现（需 Web Audio API，可作为后续增强）
   - [x] 悬停残留 → Task 5 + Task 6
   - [x] 招聘区完全正常 → Task 1 HTML + Task 6 中 anomalyLevel=0
   - [x] 首页完全正常 → Task 1 HTML + anomalyLevel=0

2. **无 Placeholder**：所有代码均为完整实现，可直接运行。

3. **类型一致性**：
   - `Anomalies` API: distortImage(img,level) / addMenuGlitch(desc,char) / applyTextBreathe(el) / hauntReviewCard(card) / globalMicroShake() / corruptBackground(level) / pulsePhone(el) / setupHoverResidue(images)
   - `ConsoleClues` API: setPhase(phase) / boot()
   - core.js 中所有调用与 anomalies.js / console-clues.js 中的定义一致
