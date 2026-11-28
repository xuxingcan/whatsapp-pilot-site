(() => {
  'use strict';

  const STORAGE_KEY = 'whatsapp-pilot-site-language';
  const english = Object.create(null);
  document.querySelectorAll('[data-i18n]').forEach(element => {
    english[element.dataset.i18n] = element.textContent;
  });
  document.querySelectorAll('[data-i18n-label]').forEach(element => {
    english[element.dataset.i18nLabel] = element.getAttribute('aria-label');
  });

  Object.assign(english, {
    pageTitle: 'WhatsApp Pilot — More conversation. Less busywork.',
    pageDescription: 'A little more power for your everyday WhatsApp. Keep saved messages, automate replies, organize chats, and send thoughtful broadcasts with WhatsApp Pilot for Windows.',
    downloadPendingTitle: 'Your desktop upgrade is on its way.',
    downloadPendingBody: 'The Windows download is not available here yet. Please check back soon.',
    feedbackPendingTitle: 'A place for your ideas, coming soon.',
    feedbackPendingBody: 'The feedback channel is not open yet. Please check back soon to share a suggestion or report a problem.',
    contactTitle: 'Contact me',
    contactBody: 'Have a question, suggestion, or feedback? You can contact me by email.',
    privacyTitle: 'A simple website. A small footprint.',
    privacyBody: 'This website stores only your language preference in this browser. It does not connect to your WhatsApp account and does not include analytics or tracking scripts.\n\nWhen hosted on GitHub Pages, GitHub may log visitor IP addresses for security. Download and feedback links open external services with their own privacy policies. GitHub feedback requires a GitHub account; feedback submitted to a public repository is public.'
  });

  const chinese = {
    skip: '跳转到正文',
    homeLabel: 'WhatsApp Pilot 首页',
    languageLabel: '网站语言',
    navLabel: '主导航',
    navFeatures: '功能介绍',
    navStart: '如何使用',
    navFaq: '常见问题',
    navDownload: '获取 Pilot',
    contactButton: '联系我',
    contactEmailLabel: '邮箱',
    contactTitle: '联系我',
    contactBody: '如果你有问题、建议或反馈，可以通过以下邮箱联系我。',
    heroEyebrow: '熟悉的 WHATSAPP，更多可能。',
    heroTitle1: '少一些重复操作，',
    heroTitle2: '多一些自在沟通。',
    heroDescription: '为熟悉的 WhatsApp 添一点新本领。整理聊天、自动回复日常问题、留住重要信息，在一个桌面工作台里，把沟通打理得井井有条。',
    downloadWindows: '下载 Windows 版',
    explore: '探索更多功能',
    heroFootnote: '专为桌面打造，融入你的每一天。',
    artCaption: '一点小帮助，就在聊天里。',
    previewLabel: '使用虚构内容的产品功能示意',
    demoChats: '聊天',
    demoSearch: '搜索聊天',
    demoListMessage: '太好了，谢谢！',
    tagCustomer: '客户',
    demoStudio: '明天见',
    tagTeam: '团队',
    demoJamie: '看起来不错',
    demoWeekend: '图片',
    demoContact: '联系人',
    demoNote: '适合上午跟进',
    demoToday: '今天',
    demoIncoming: '你好，请问你们几点营业？',
    demoReply: '你好！我们的营业时间是周一至周五，上午 9 点到下午 6 点。有什么可以帮你？',
    demoRuleMatched: '营业时间 · 已匹配规则',
    demoComposer: '输入消息',
    floatTitle: '又少打了一次重复回复。',
    floatText: '按你的规则，用你的语气。',
    demoDisclaimer: '界面示意 · 聊天内容均为虚构',
    coreLabel: '核心功能',
    tabTags: '标签与备注',
    tabReplies: '自动回复',
    tabRestore: '防撤回',
    tabBroadcast: '消息群发',
    featuresEyebrow: '小工具，让日常大不一样。',
    featuresTitle1: '专注每一次对话，',
    featuresTitle2: '其他的交给 Pilot。',
    featuresIntro: '围绕你已有的聊天习惯，补上恰到好处的功能。按需开启，让工作台更适合你。',
    tabsLabel: '探索功能',
    tagsKicker: '多一点背景，少一点翻找。',
    tagsTitle: '记住每一个人，\n不只是一个聊天。',
    tagsBody: '客户、同事，或是稍后要跟进的对话。直接在 WhatsApp 中为联系人和群聊添加标签与备注，下次打开时，重要细节一目了然。',
    tagsBullet1: '彩色标签，聊天列表里一眼找到',
    tagsBullet2: '备注内容，在聊天中直接查看和编辑',
    tagsBullet3: '按账号分别保存在本机',
    noteSubtitle: '给下一次聊天留一点线索',
    noteTags: '标签',
    tagFollowUp: '待跟进',
    noteLabel: '备注',
    sampleNote: '对新系列感兴趣。\n适合上午跟进 ☀',
    savedLocally: '已保存在本机',
    tagsSticker: '重要细节，不用再翻聊天记录。',
    repliesKicker: '重复的问题，交给规则处理。',
    repliesTitle: '回复依然用心，\n打字可以少一点。',
    repliesBody: '用你写好的内容回答常见问题。匹配新收到的文字，为每条规则选择生效的聊天范围，并分别设置冷却时间。',
    repliesBullet1: '支持包含关键词和完全匹配',
    repliesBullet2: '私聊、群聊、全部或手动选择聊天',
    repliesBullet3: '多条规则同时生效，各自独立控制',
    ruleName: '营业时间',
    ruleWhen: '当消息包含',
    ruleKeyword: '几点营业',
    ruleReplyLabel: '回复内容',
    ruleScope: '仅私聊',
    ruleCooldown: '冷却 60 秒',
    ruleCaption: '设置一次，始终由你掌控。',
    restoreKicker: '留住对话里重要的上下文。',
    restoreTitle: '对方撤回了，\n本机还有一份。',
    restoreBody: '消息被撤回后，直接在原位置查看 Pilot 提前保存的副本。读原文、看图片、播放已保存的媒体，都不必离开当前聊天。',
    restoreBullet1: '支持文字、图片、视频、语音和文件',
    restoreBullet2: '在原聊天位置显示本地副本',
    restoreBullet3: '本机加密保存，可随时清理记录',
    restoreLimit: '仅对功能开启时已成功保存的受支持内容生效，无法恢复从未备份过的消息。',
    deletedMessage: '这条消息已被删除',
    localCopy: '已撤回 · 本机保留',
    savedMessage: '明天上午 10 点在咖啡馆见吧，我把样品带过来！',
    restoreCaption: '已保存的媒体，也留在原对话里。',
    broadcastKicker: '一条近况，发给合适的人。',
    broadcastTitle: '内容只写一次，\n发给谁由你选择。',
    broadcastBody: '把文字消息发给你选定的聊天。先核对收件人，再设置发送间隔，开始后随时查看每个聊天的处理进度。',
    broadcastBullet1: '选择私聊、群聊，或手动勾选聊天',
    broadcastBullet2: '发送前预览并确认收件人',
    broadcastBullet3: '随时暂停、继续或停止任务',
    broadcastSampleTitle: '工作室的小更新',
    broadcastDraft: '草稿',
    broadcastSample: '我们的新系列准备好啦！感兴趣的话，随时来看看。',
    broadcastRecipients: '已选择 3 个聊天',
    broadcastInterval: '间隔 10 秒',
    broadcastCaption: '你的名单，你的节奏，你的消息。',
    featureDemoNote: '以上为使用示例内容的功能演示，此网站不会发送任何 WhatsApp 消息。',
    everydayEyebrow: '熟悉，又顺手。',
    everydayTitle: '自然融入\n你的每一天。',
    desktopTitle: '一个舒适的桌面空间',
    desktopBody: '保留登录状态，接收桌面通知，自由选择浅色或深色外壳主题。打开就能接着聊。',
    localTitle: '增强数据，留在本机',
    localBody: '备注、回复规则和消息副本在本机加密保存。需要哪些功能，由你决定。',
    languageTitle: '中文、英文，都顺手',
    languageBody: '默认以英文开始，也可以在设置中切换简体中文。Pilot 会记住你的选择。',
    startEyebrow: '轻松开始，慢慢用顺手。',
    startTitle: '还是熟悉的开始，\n多一点日常的从容。',
    startIntro: '继续使用你的 WhatsApp 账号，为桌面添几件好用的工具。',
    step1Title: '获取 Pilot',
    step1Body: '下载 Windows 客户端，在电脑上打开。',
    step2Title: '关联 WhatsApp',
    step2Body: '打开手机 WhatsApp 的“已关联的设备”，扫描客户端中的二维码。',
    step3Title: '调成喜欢的样子',
    step3Body: '添加第一个标签或回复规则，按需开启适合你的功能。',
    faqEyebrow: '开始之前，了解这些。',
    faqTitle: '你可能想问的，\n都说清楚。',
    faqIntro: '关于 Pilot，这里有一些直接的回答。',
    faq1Question: '这是 WhatsApp 官方客户端吗？',
    faq1Answer: '不是。WhatsApp Pilot 是独立的桌面客户端，为 WhatsApp Web 添加增强功能，与 WhatsApp 或 Meta 没有官方关联，也未获其背书或赞助。',
    faq2Question: '支持哪些操作系统？',
    faq2Answer: '目前主要支持 Windows。你需要已有的 WhatsApp 账号，以及能够正常访问 WhatsApp Web 的网络连接。',
    faq3Question: '能恢复所有撤回消息吗？',
    faq3Answer: '不能，只能显示撤回前已经成功保存在本机的受支持消息和媒体。请先开启防撤回并保持客户端运行。此前已撤回的消息、未保存的媒体和阅后即焚内容无法恢复。本地副本保留 7 天，并有存储容量限制。',
    faq4Question: '关闭客户端后，自动回复还会运行吗？',
    faq4Answer: '不会。Pilot 需要保持打开、联网并已登录。自动回复只处理规则开启后新收到的文字消息。关闭客户端或断网时，群发任务会暂停，恢复后需要手动继续。',
    faq5Question: '备注和规则保存在哪里？',
    faq5Answer: '标签、备注、自动回复规则、群发草稿和消息副本按 WhatsApp 账号分别加密保存在本机。WhatsApp 的连接与消息收发仍然使用 WhatsApp 自身的服务。',
    faq6Question: '群发支持发送图片吗？',
    faq6Answer: '目前群发仅支持文字。你可以从 WhatsApp Web 已加载的聊天中选择收件人，预览并确认名单，设置发送间隔后再开始。',
    downloadEyebrow: '多一点 PILOT，少一点忙碌。',
    downloadTitle: '让每一次沟通，都从容一点。',
    downloadBody: '为你的 WhatsApp，添一个更顺手的桌面工作台。',
    windowsDesktop: 'Windows 客户端',
    feedbackTitle: '有想法？我们愿意听听。',
    feedbackBody: '发现了问题，或想到了新功能，都可以告诉我们。',
    feedbackButton: '意见反馈',
    privacyButton: '网站隐私',
    disclaimer: '独立项目，与 WhatsApp 或 Meta 没有官方关联。',
    close: '关闭',
    understood: '知道了',
    pageTitle: 'WhatsApp Pilot — 少一些重复操作，多一些自在沟通。',
    pageDescription: '为日常 WhatsApp 沟通添一点新本领。在 Windows 桌面工作台中使用防撤回、自动回复、标签备注和文字群发。',
    downloadPendingTitle: 'Windows 版下载即将开放。',
    downloadPendingBody: '这里暂时还没有可用的下载链接，请稍后再来看看。',
    feedbackPendingTitle: '反馈入口即将开放。',
    feedbackPendingBody: '反馈渠道暂未开放。请稍后再来，分享你的建议或报告遇到的问题。',
    privacyTitle: '简单的网站，轻量的访问。',
    privacyBody: '本网站只在当前浏览器保存你的语言偏好，不连接你的 WhatsApp 账号，也没有加入访问分析或追踪脚本。\n\n网站托管于 GitHub Pages 时，GitHub 可能出于安全目的记录访客 IP 地址。下载和反馈链接会打开外部服务，其隐私政策分别适用。GitHub 反馈需要登录 GitHub 账号；提交到公开仓库的反馈将公开可见。'
  };

  let language = 'en';
  let dialogKind = null;
  const dialog = document.querySelector('#info-dialog');
  const translations = { en: english, 'zh-CN': chinese };
  const translate = key => translations[language][key] ?? english[key] ?? '';

  function updateDialog() {
    if (!dialogKind) return;
    const keys = {
      download: ['downloadPendingTitle', 'downloadPendingBody'],
      feedback: ['feedbackPendingTitle', 'feedbackPendingBody'],
      privacy: ['privacyTitle', 'privacyBody'],
      contact: ['contactTitle', 'contactBody']
    }[dialogKind];
    document.querySelector('#dialog-title').textContent = translate(keys[0]);
    document.querySelector('#dialog-description').textContent = translate(keys[1]);
    document.querySelector('#dialog-contact').hidden = dialogKind !== 'contact';
  }

  function setLanguage(next, remember = true) {
    language = next === 'zh-CN' ? 'zh-CN' : 'en';
    document.documentElement.lang = language;
    document.querySelectorAll('[data-i18n]').forEach(element => {
      element.textContent = translate(element.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-label]').forEach(element => {
      element.setAttribute('aria-label', translate(element.dataset.i18nLabel));
    });
    document.querySelectorAll('[data-language]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.language === language));
    });
    document.title = translate('pageTitle');
    document.querySelector('meta[name="description"]').content = translate('pageDescription');
    document.querySelector('meta[property="og:title"]').content = translate('pageTitle');
    document.querySelector('meta[property="og:description"]').content = translate('pageDescription');
    updateDialog();
    if (remember) {
      try { localStorage.setItem(STORAGE_KEY, language); } catch { /* The site also works with browser storage disabled. */ }
    }
  }

  function showFeature(name, focus = false) {
    const active = document.querySelector(`[data-feature="${name}"]`);
    if (!active) return;
    document.querySelectorAll('[data-feature]').forEach(button => {
      const selected = button === active;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
    });
    document.querySelectorAll('[role="tabpanel"]').forEach(panel => {
      panel.hidden = panel.id !== `panel-${name}`;
    });
    if (focus) active.focus();
  }

  function showDialog(kind) {
    dialogKind = kind;
    updateDialog();
    dialog.showModal();
    document.body.classList.add('dialog-open');
  }

  // Only public HTTPS destinations are accepted. Never put an access token in this file.
  function safeUrl(value, repository = false) {
    if (typeof value !== 'string' || !value.trim()) return null;
    try {
      const url = new URL(value.trim());
      if (url.protocol !== 'https:' || url.username || url.password) return null;
      if (repository) {
        if (url.hostname !== 'github.com' || url.port || !/^\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+\/?$/.test(url.pathname)) return null;
        url.pathname = url.pathname.replace(/\/$/, '').replace(/\.git$/, '');
        url.search = '';
        url.hash = '';
      }
      return url;
    } catch { return null; }
  }

  function performAction(action) {
    const config = window.PILOT_SITE || {};
    if (action === 'privacy' || action === 'contact') return showDialog(action);
    // Unknown actions must never silently fall through to the repository URL.
    if (action !== 'download' && action !== 'feedback') return;
    const url = action === 'download' ? safeUrl(config.downloadUrl) : safeUrl(config.repositoryUrl, true);
    if (!url) return showDialog(action);
    if (action === 'feedback') url.pathname += '/issues/new/choose';
    // A normal user-initiated link keeps popup blockers and browser download behavior predictable.
    const link = document.createElement('a');
    link.href = url.href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.append(link);
    link.click();
    link.remove();
  }

  document.querySelectorAll('[data-language]').forEach(button => {
    button.addEventListener('click', () => setLanguage(button.dataset.language));
  });
  const tabs = [...document.querySelectorAll('[data-feature]')];
  tabs.forEach((button, index) => {
    button.addEventListener('click', () => showFeature(button.dataset.feature));
    button.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next === undefined) return;
      event.preventDefault();
      showFeature(tabs[next].dataset.feature, true);
    });
  });
  document.querySelectorAll('[data-open-feature]').forEach(link => {
    link.addEventListener('click', () => showFeature(link.dataset.openFeature));
  });
  document.querySelectorAll('[data-action]').forEach(button => {
    button.addEventListener('click', () => performAction(button.dataset.action));
  });
  document.querySelectorAll('[data-close-dialog]').forEach(button => {
    button.addEventListener('click', () => dialog.close());
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('dialog-open');
    dialogKind = null;
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  document.querySelector('[data-year]').textContent = String(new Date().getFullYear());
  const version = window.PILOT_SITE?.version;
  if (typeof version === 'string' && version.trim()) document.querySelector('[data-version]').textContent = `v${version.trim().replace(/^v/, '')}`;
  try { setLanguage(localStorage.getItem(STORAGE_KEY), false); } catch { setLanguage('en', false); }
})();
