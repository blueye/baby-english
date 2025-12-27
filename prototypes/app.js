// ===== 全局状态管理 =====
const AppState = {
  currentPage: 'home',
  userProgress: {
    continuousDays: 3,
    totalCoins: 120,
    completedLessons: 5,
    totalLessons: 10,
    badges: ['streak-3', 'first-lesson'],
    stickers: ['number-1', 'number-2', 'teddy-happy']
  },
  currentLesson: {
    id: 's1-numbers-n1',
    title: 'Numbers 1-3',
    currentStage: 0,
    totalStages: 7,
    errors: 0,
    correctAnswers: 0
  }
};

// ===== 音效模拟器 =====
const AudioSimulator = {
  play(text) {
    const indicator = document.getElementById('audio-indicator');
    indicator.textContent = `🔊 "${text}"`;
    indicator.classList.add('show');

    setTimeout(() => {
      indicator.classList.remove('show');
    }, 2000);

    console.log(`🔊 Playing audio: ${text}`);
  },

  playEffect(effect) {
    console.log(`🎵 Sound effect: ${effect}`);
  }
};

// ===== 粒子效果 =====
function createParticles(x, y, emoji = '⭐') {
  for (let i = 0; i < 10; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.textContent = emoji;
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.fontSize = (20 + Math.random() * 20) + 'px';

    const angle = (Math.PI * 2 * i) / 10;
    const distance = 50 + Math.random() * 50;
    particle.style.setProperty('--tx', Math.cos(angle) * distance + 'px');
    particle.style.setProperty('--ty', Math.sin(angle) * distance + 'px');

    document.body.appendChild(particle);

    setTimeout(() => particle.remove(), 1000);
  }
}

// ===== 页面渲染器 =====
const Pages = {
  home: () => `
        <div class="home-page">
            <div class="hero-section">
                <div class="hero-character">🐻</div>
                <h1>Hello!</h1>
            </div>
            
            <div class="card streak-card">
                <div class="streak-info">
                    <div class="streak-icon">🔥</div>
                    <div class="streak-text">
                        <h3>${
      AppState.userProgress.continuousDays} 天连续学习</h3>
                        <p>太棒了！继续保持！</p>
                    </div>
                </div>
            </div>
            
            <div class="card progress-card">
                <h3>今日进度</h3>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${
      (AppState.userProgress.completedLessons /
       AppState.userProgress.totalLessons) *
      100}%">
                        ${AppState.userProgress.completedLessons}/${
      AppState.userProgress.totalLessons}
                    </div>
                </div>
            </div>
            
            <button class="btn btn-primary start-button" onclick="startLesson()">
                开始学习 ▶️
            </button>
        </div>
    `,

  map: () => `
        <div class="map-page">
            <div class="level-tabs">
                <button class="level-tab active">S1 启蒙</button>
                <button class="level-tab">S2 提升</button>
                <button class="level-tab">S3 进阶</button>
            </div>
            
            <div class="theme-islands">
                ${generateIslandCards()}
            </div>
        </div>
    `,

  lesson: () => `
        <div class="lesson-page">
            <div class="lesson-header">
                <div class="lesson-title">
                    <h2>${AppState.currentLesson.title}</h2>
                    <p>学习数字 one, two, three</p>
                    <div class="lesson-progress-bar">
                        <div class="lesson-progress-fill" style="width: ${
      (AppState.currentLesson.currentStage /
       AppState.currentLesson.totalStages) *
      100}%"></div>
                    </div>
                </div>
            </div>
            
            <div class="stage-container">
                ${renderLessonStage()}
            </div>
        </div>
    `,

  interaction: () => `
        <div class="interaction-page">
            <div class="question-prompt">
                <p class="prompt-text">Show me number two</p>
                <div class="speaker-icon" onclick="replayPrompt()">🔊</div>
            </div>
            
            <div class="options-grid">
                <div class="option-card" onclick="selectOption(this, false, 'one')">
                    <div class="option-icon">1️⃣</div>
                    <div class="option-label">One</div>
                </div>
                <div class="option-card" onclick="selectOption(this, true, 'two')">
                    <div class="option-icon">2️⃣</div>
                    <div class="option-label">Two</div>
                </div>
                <div class="option-card" onclick="selectOption(this, false, 'three')">
                    <div class="option-icon">3️⃣</div>
                    <div class="option-label">Three</div>
                </div>
            </div>
            
            <div class="feedback-overlay" id="feedback-overlay">
                <div class="feedback-content">
                    <div class="feedback-icon" id="feedback-icon">✨</div>
                    <div class="feedback-text" id="feedback-text">Great job!</div>
                    <button class="btn btn-primary" onclick="nextQuestion()">继续</button>
                </div>
            </div>
        </div>
    `,

  rewards: () => `
        <div class="rewards-page">
            <div class="rewards-header">
                <h1>🏆 我的奖励</h1>
                <div class="coins-display">💰 ${
      AppState.userProgress.totalCoins} 积分</div>
            </div>
            
            <div class="badges-section">
                <h2 class="section-title">🎖️ 勋章墙</h2>
                <div class="card">
                    <div class="badges-grid">
                        ${generateBadges()}
                    </div>
                </div>
            </div>
            
            <div class="stickers-section">
                <h2 class="section-title">🎨 贴纸册</h2>
                <div class="card">
                    <div class="stickers-grid">
                        ${generateStickers()}
                    </div>
                </div>
            </div>
        </div>
    `
};

// ===== 生成岛屿卡片 =====
function generateIslandCards() {
  const islands = [
    {
      id: 'numbers',
      name: 'Numbers 数字',
      icon: '🔢',
      progress: '3/4',
      stars: 9,
      locked: false
    },
    {
      id: 'colors',
      name: 'Colors 颜色',
      icon: '🎨',
      progress: '0/3',
      stars: 0,
      locked: false
    },
    {
      id: 'animals',
      name: 'Animals 动物',
      icon: '🐱',
      progress: '0/3',
      stars: 0,
      locked: true
    },
    {
      id: 'farm',
      name: 'Farm 农场',
      icon: '🚜',
      progress: '0/3',
      stars: 0,
      locked: true
    },
    {
      id: 'fruits',
      name: 'Fruits 水果',
      icon: '🍎',
      progress: '0/3',
      stars: 0,
      locked: true
    },
    {
      id: 'social',
      name: 'Social 社交',
      icon: '👋',
      progress: '0/3',
      stars: 0,
      locked: true
    }
  ];

  return islands
      .map(
          island => `
        <div class="island-card ${island.locked ? 'locked' : ''}" onclick="${
              island.locked ? '' : 'showPage(\'lesson\')'}">
            <div class="island-icon">${island.icon}</div>
            <div class="island-title">${island.name}</div>
            <div class="island-progress">完成 ${island.progress}</div>
            <div class="island-stars">
                ${generateStars(island.stars, 9)}
            </div>
        </div>
    `).join('');
}

// ===== 生成星星显示 =====
function generateStars(earned, total) {
  let stars = '';
  for (let i = 0; i < total; i++) {
    stars += i < earned ? '⭐' : '☆';
  }
  return stars;
}

// ===== 渲染课程阶段 =====
function renderLessonStage() {
  const stage = AppState.currentLesson.currentStage;

  if (stage === 0) {
    return `
            <div class="stage-character">🐻</div>
            <div class="stage-instruction">Hi! I'm Teddy!<br>Today, let's learn numbers: one, two, three!</div>
            <button class="btn btn-primary" onclick="nextStage()">开始学习 ▶️</button>
        `;
  } else if (stage === 1) {
    return `
            <div class="stage-character">1️⃣</div>
            <div class="stage-instruction">Listen carefully!</div>
            <button class="replay-button" onclick="playWarmup()">🔊 重播</button>
            <button class="btn btn-primary" onclick="nextStage()">继续</button>
        `;
  } else if (stage === 2) {
    return `
            <div class="stage-instruction">现在让我们来练习！</div>
            <button class="btn btn-primary" onclick="showPage('interaction')">开始练习 ▶️</button>
        `;
  } else {
    return `
            <div class="stage-character">🎉</div>
            <div class="stage-instruction">课程完成！</div>
            <button class="btn btn-primary" onclick="showReward()">查看奖励</button>
        `;
  }
}

// ===== 生成勋章 =====
function generateBadges() {
  const badges = [
    {id: 'streak-3', name: '3天连胜', icon: '🔥', unlocked: true},
    {id: 'first-lesson', name: '第一课', icon: '🎓', unlocked: true},
    {id: 'voice-5', name: '勇气勋章', icon: '🎤', unlocked: false},
    {id: 'streak-7', name: '7天连胜', icon: '🔥🔥', unlocked: false},
    {id: 'numbers-master', name: '数字大师', icon: '🔢', unlocked: false},
    {id: 'colors-master', name: '颜色大师', icon: '🎨', unlocked: false}
  ];

  return badges
      .map(badge => `
        <div class="badge-card ${badge.unlocked ? '' : 'locked'}">
            <div class="badge-icon">${badge.icon}</div>
            <div class="badge-name">${badge.name}</div>
        </div>
    `).join('');
}

// ===== 生成贴纸 =====
function generateStickers() {
  const stickers = [
    {id: 'number-1', name: '数字 1', icon: '1️⃣', unlocked: true},
    {id: 'number-2', name: '数字 2', icon: '2️⃣', unlocked: true},
    {id: 'teddy-happy', name: '开心泰迪', icon: '🐻', unlocked: true},
    {id: 'number-3', name: '数字 3', icon: '3️⃣', unlocked: false},
    {id: 'star', name: '星星', icon: '⭐', unlocked: false},
    {id: 'rainbow', name: '彩虹', icon: '🌈', unlocked: false}
  ];

  return stickers
      .map(sticker => `
        <div class="sticker-card ${sticker.unlocked ? '' : 'locked'}">
            <div class="sticker-icon">${sticker.icon}</div>
            <div class="sticker-name">${sticker.name}</div>
        </div>
    `).join('');
}

// ===== 页面切换 =====
function showPage(pageName) {
  AppState.currentPage = pageName;
  const container = document.getElementById('page-container');
  container.innerHTML = Pages[pageName]();

  // 页面切换动画
  container.style.opacity = '0';
  setTimeout(() => {
    container.style.transition = 'opacity 0.3s ease';
    container.style.opacity = '1';
  }, 10);

  AudioSimulator.playEffect('page-transition');
}

// ===== 交互事件处理 =====
function startLesson() {
  AudioSimulator.playEffect('button-click');
  showPage('lesson');
}

function nextStage() {
  AppState.currentLesson.currentStage++;
  AudioSimulator.playEffect('button-click');
  showPage('lesson');
}

function playWarmup() {
  AudioSimulator.play('One. Two. Three. One, two, three!');
}

function replayPrompt() {
  AudioSimulator.play('Show me number two');
}

function selectOption(element, isCorrect, value) {
  // 移除所有选中状态
  document.querySelectorAll('.option-card').forEach(card => {
    card.classList.remove('selected');
  });

  // 标记当前选择
  element.classList.add('selected');

  setTimeout(() => {
    if (isCorrect) {
      element.classList.add('correct');
      AudioSimulator.play('Right! It\'s number two!');
      AudioSimulator.playEffect('correct');

      // 创建粒子效果
      const rect = element.getBoundingClientRect();
      createParticles(
          rect.left + rect.width / 2, rect.top + rect.height / 2, '⭐');

      AppState.currentLesson.correctAnswers++;

      // 显示反馈
      showFeedback(true);
    } else {
      element.classList.add('incorrect');
      AudioSimulator.play('Oops, try again!');
      AudioSimulator.playEffect('incorrect');

      AppState.currentLesson.errors++;

      // 如果错误2次，高亮正确答案
      if (AppState.currentLesson.errors >= 2) {
        setTimeout(() => {
          const correctCard =
              document.querySelector('.option-card:nth-child(2)');
          correctCard.style.border = '4px solid gold';
          correctCard.style.animation = 'pulse 1s infinite';
        }, 800);
      }

      // 移除错误标记
      setTimeout(() => {
        element.classList.remove('selected', 'incorrect');
      }, 800);
    }
  }, 300);
}

function showFeedback(isCorrect) {
  const overlay = document.getElementById('feedback-overlay');
  const icon = document.getElementById('feedback-icon');
  const text = document.getElementById('feedback-text');

  if (isCorrect) {
    icon.textContent = '🎉';
    text.textContent = 'Awesome! 太棒了！';
    text.className = 'feedback-text correct';
  } else {
    icon.textContent = '💪';
    text.textContent = 'Try again! 再试试！';
    text.className = 'feedback-text incorrect';
  }

  overlay.classList.add('show');
}

function nextQuestion() {
  const overlay = document.getElementById('feedback-overlay');
  overlay.classList.remove('show');

  // 重置选项
  document.querySelectorAll('.option-card').forEach(card => {
    card.className = 'option-card';
  });

  AppState.currentLesson.errors = 0;

  // 模拟进入下一题或完成
  setTimeout(() => {
    alert('太棒了！继续下一题或返回地图页面查看更多内容。');
  }, 300);
}

function showReward() {
  const stars = AppState.currentLesson.errors <= 2 ?
      3 :
      (AppState.currentLesson.errors <= 5 ? 2 : 1);
  const coins = AppState.currentLesson.correctAnswers * 10;

  alert(`🎉 课程完成！\n⭐ 获得 ${stars} 颗星\n💰 获得 ${
      coins} 积分\n🎨 获得 1 张贴纸`);

  AppState.userProgress.totalCoins += coins;
  AppState.userProgress.completedLessons++;

  showPage('home');
}

// ===== 初始化 =====
document.addEventListener('DOMContentLoaded', () => {
  showPage('home');
  console.log('🎮 Baby English Prototype Loaded!');
  console.log('📱 使用顶部导航切换不同页面查看原型');
});
