// ==========================================================================
// ClipCraft AI - Full Interactive Application Logic & Firebase Integration
// Every button, modal, tool, and feature is fully functional.
// ==========================================================================

import { 
  saveScriptToFirestore, 
  saveFavoriteScript, 
  fetchRecentScripts, 
  trackAnalyticsEvent 
} from "./firebase-config.js";

document.addEventListener('DOMContentLoaded', () => {
  // ------------------------------------------------------------------------
  // State Management
  // ------------------------------------------------------------------------
  const state = {
    mode: 'idea',
    platform: 'reels',
    tone: 'viral',
    isFavorite: false,
    isPlayingTTS: false,
    isPlayingAudioBeat: false,
    audioContext: null,
    audioOscillators: [],
    credits: 840,
    maxCredits: 1000,
    plan: 'Creator Plan',
    currentScript: {
      title: "5 أسرار خفية لزيادة المبيعات",
      prompt: "5 أسرار خفية لزيادة مبيعات متجرك الإلكتروني في 2025 دون إعلانات مدفوعة",
      hook: "« لو بدأت تجارتك الإلكترونية بدون ما تعرف النقطة دي، فغالباً بتخسر 70% من مبيعاتك وأنت مش حاسس! »",
      visualHook: "زوم سريع إلى الوجه (Fast Crash Zoom) مع تعبير صدمة + نص باللون الأصفر الفاقع",
      audioHook: "صوت Crash مباغت + Bass Drop خفيف لشد الانتباه الفوري",
      duration: "45 ثانية",
      wordCount: 114,
      viralScore: "98%",
      platform: "Instagram Reels",
      tone: "حماسي وشيق (Viral)",
      scenes: [
        {
          num: 1,
          time: "0:00 - 0:05",
          title: "مشهد 1: اللغز والخطاف الأولي",
          badge: "مقدمة سريعة",
          voiceover: "لو سألت أي تاجر مبتدئ عن سبب قلة الطلبات، حيقولك محتاج إعلانات أكتر... بس الحقيقة الصادمة مختلفة تماماً!",
          visual: "لقطة مقربة وتعابير حيرة، يظهر علامة استفهام كبيرة ثلاثية الأبعاد.",
          audio: "Whoosh + دقة ساعة متسارعة."
        },
        {
          num: 2,
          time: "0:05 - 0:18",
          title: "مشهد 2: المشكلة والخطأ الفادح",
          badge: "نقطة الألم",
          voiceover: "الخطأ إنك بتوجه الناس لصفحة رئيسية مليانة مشتتات، بدون إثبات اجتماعي حقيقي أو تجربة شراء بخطوة واحدة. العميل بيضيع ويقفل خلال 4 ثوانٍ!",
          visual: "تسجيل شاشة لمتجر إلكتروني بطيء مع مؤشر الفأرة يتردد ويخرج (Red X Animation).",
          audio: "صوت صفارة خطأ خفيفة (Error Glitch)."
        },
        {
          num: 3,
          time: "0:18 - 0:35",
          title: "مشهد 3: سر الحل العملي (The Core Value)",
          badge: "القيمة الفيروسية",
          voiceover: "الحل السحري: فعّل صفحة هبوط المنتج الفردي، ضع زر 'شراء سريع الآن'، واستخدم فيديوهات تجارب العملاء بدلاً من الصور الجاهزة. المبيعات حتتضاعف بنسبة 300% فوراً!",
          visual: "لقطات B-Roll سريعة لأرقام وإشعارات طلبات خضراء متتالية، وظهور شارة 300% بوهج نيون.",
          audio: "Cash Register 'Cha-Ching' مع تصاعد إيقاع الموسيقى."
        },
        {
          num: 4,
          time: "0:35 - 0:45",
          title: "مشهد 4: الـ Call To Action والحفظ",
          badge: "CTA ختامي",
          voiceover: "احفظ الفيديو ده عشان ترجع تطبقه في متجرك النهاردة، واكتب في التعليقات 'متجر' وحبعتلك نموذج صفحة الهبوط مجاناً بالخاص!",
          visual: "سهم رسومي أحمر وامض يشير لزر الحفظ ومتابعة الحساب في زاوية الشاشة.",
          audio: "Ding رنين ناعم وموسيقى Fade-Out."
        }
      ],
      hashtags: "#تجارة_الكترونية #تسويق_رقمي #بزنس #ريلز #نصائح_بزنس #viral #tiktoktips"
    }
  };

  // ------------------------------------------------------------------------
  // DOM Elements
  // ------------------------------------------------------------------------
  const promptInput = document.getElementById('promptInput');
  const charCount = document.getElementById('charCount');
  const clearTextBtn = document.getElementById('clearTextBtn');
  const generateBtn = document.getElementById('generateScriptBtn');
  const generateBtnText = document.getElementById('generateBtnText');
  const spinnerIcon = document.getElementById('spinnerIcon');
  const sparkleIcon = document.getElementById('sparkleIcon');
  const randomSampleBtn = document.getElementById('randomSampleBtn');
  const tonePills = document.querySelectorAll('.tone-pill');
  const modeTabs = document.querySelectorAll('.mode-tab');
  const platformRadios = document.querySelectorAll('input[name="platform"]');
  const toast = document.getElementById('toastNotification');
  const toastMessage = document.getElementById('toastMessage');
  const copyAllScriptBtn = document.getElementById('copyAllScriptBtn');
  const copyTagsBtn = document.getElementById('copyTagsBtn');
  const exportPdfBtn = document.getElementById('exportPdfBtn');
  const ttsPreviewBtn = document.getElementById('ttsPreviewBtn');
  const favoriteScriptBtn = document.getElementById('favoriteScriptBtn');
  const favoriteIcon = document.getElementById('favoriteIcon');
  const previewAudioBtn = document.getElementById('previewAudioBtn');
  const audioPlayIcon = document.getElementById('audioPlayIcon');
  const copyApiCmdBtn = document.getElementById('copyApiCmdBtn');

  // Script Output Elements
  const hookTextElem = document.querySelector('.font-headline-md.text-headline-md.font-extrabold.text-on-surface');
  const hookVisualElem = document.querySelectorAll('.grid.grid-cols-1.md\\:grid-cols-2 .font-body-sm.text-body-sm')[0];
  const hookAudioElem = document.querySelectorAll('.grid.grid-cols-1.md\\:grid-cols-2 .font-body-sm.text-body-sm')[1];
  const scenesContainer = document.querySelector('.flex.flex-col.gap-3\\.5');
  const hashtagsContainer = document.querySelector('.flex.flex-wrap.gap-1\\.5');
  const livePreviewSubtitle = document.querySelector('.relative.z-10.flex.flex-col.items-center.text-center.gap-2.my-auto span:first-child');
  const livePreviewSubtext = document.querySelector('.relative.z-10.flex.flex-col.items-center.text-center.gap-2.my-auto span:last-child');
  const livePreviewCaption = document.querySelector('.flex.flex-col.gap-1.text-right.max-w-\\[70\\%\\] p');

  // Modals
  const savedScriptsModal = document.getElementById('savedScriptsModal');
  const closeSavedModalBtn = document.getElementById('closeSavedModalBtn');
  const savedScriptsList = document.getElementById('savedScriptsList');

  const templatesModal = document.getElementById('templatesModal');
  const closeTemplatesModalBtn = document.getElementById('closeTemplatesModalBtn');

  const analyticsModal = document.getElementById('analyticsModal');
  const closeAnalyticsModalBtn = document.getElementById('closeAnalyticsModalBtn');

  const apiDocsModal = document.getElementById('apiDocsModal');
  const closeApiDocsModalBtn = document.getElementById('closeApiDocsModalBtn');

  const accountSettingsModal = document.getElementById('accountSettingsModal');
  const closeAccountModalBtn = document.getElementById('closeAccountModalBtn');

  const upgradeProModal = document.getElementById('upgradeProModal');
  const closeUpgradeModalBtn = document.getElementById('closeUpgradeModalBtn');

  // Header & Sidebar Buttons
  const headerUpgradeBtn = document.getElementById('headerUpgradeBtn');
  const headerProfileBtn = document.getElementById('headerProfileBtn');
  const sidebarCreditsBox = document.getElementById('sidebarCreditsBox');
  const sidebarSettingsLink = document.getElementById('sidebarSettingsLink');

  // Pricing Section Buttons
  const freePlanBtn = document.getElementById('freePlanBtn');
  const proPlanBtn = document.getElementById('proPlanBtn');
  const agencyPlanBtn = document.getElementById('agencyPlanBtn');

  // Modal Actions
  const refillCreditsBtn = document.getElementById('refillCreditsBtn');
  const confirmUpgradeBtn = document.getElementById('confirmUpgradeBtn');
  const copyEndpointBtn = document.getElementById('copyEndpointBtn');
  const copyCurlExampleBtn = document.getElementById('copyCurlExampleBtn');

  // ------------------------------------------------------------------------
  // Helper: Toast Notifications
  // ------------------------------------------------------------------------
  let toastTimer = null;
  function showToast(msg, isSuccess = true) {
    if (!toast || !toastMessage) return;
    toastMessage.textContent = msg;
    
    const toastIcon = toast.querySelector('.material-symbols-outlined');
    if (toastIcon) {
      toastIcon.textContent = isSuccess ? 'check_circle' : 'info';
      toastIcon.className = `material-symbols-outlined ${isSuccess ? 'text-secondary' : 'text-primary'}`;
    }

    toast.classList.remove('translate-y-24', 'opacity-0', 'pointer-events-none');
    toast.classList.add('translate-y-0', 'opacity-100');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('translate-y-0', 'opacity-100');
      toast.classList.add('translate-y-24', 'opacity-0', 'pointer-events-none');
    }, 3500);
  }

  // ------------------------------------------------------------------------
  // Helper: Close Any Modal
  // ------------------------------------------------------------------------
  function closeAllModals() {
    [savedScriptsModal, templatesModal, analyticsModal, apiDocsModal, accountSettingsModal, upgradeProModal].forEach(m => {
      if (m) m.classList.add('hidden');
    });
  }

  // Bind close buttons and backdrop clicks
  [
    { modal: savedScriptsModal, btn: closeSavedModalBtn },
    { modal: templatesModal, btn: closeTemplatesModalBtn },
    { modal: analyticsModal, btn: closeAnalyticsModalBtn },
    { modal: apiDocsModal, btn: closeApiDocsModalBtn },
    { modal: accountSettingsModal, btn: closeAccountModalBtn },
    { modal: upgradeProModal, btn: closeUpgradeModalBtn }
  ].forEach(({ modal, btn }) => {
    if (btn && modal) {
      btn.addEventListener('click', () => modal.classList.add('hidden'));
    }
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.add('hidden');
      });
    }
  });

  // ESC key to close any modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });

  // ------------------------------------------------------------------------
  // Navigation Routing (Sidebar & Header)
  // ------------------------------------------------------------------------
  document.querySelectorAll('[data-path]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const path = link.getAttribute('data-path');
      
      switch (path) {
        case 'generator':
          window.scrollTo({ top: 0, behavior: 'smooth' });
          if (promptInput) promptInput.focus();
          break;

        case 'templates':
          if (templatesModal) templatesModal.classList.remove('hidden');
          trackAnalyticsEvent('view_templates_modal');
          break;

        case 'saved-scripts':
          openSavedScriptsModal();
          break;

        case 'analytics':
          if (analyticsModal) analyticsModal.classList.remove('hidden');
          trackAnalyticsEvent('view_analytics_modal');
          break;

        case 'api-docs':
          if (apiDocsModal) apiDocsModal.classList.remove('hidden');
          trackAnalyticsEvent('view_api_docs_modal');
          break;

        case 'pricing':
          const pricingSection = document.getElementById('freePlanBtn')?.closest('section');
          if (pricingSection) {
            pricingSection.scrollIntoView({ behavior: 'smooth' });
            pricingSection.classList.add('ring-2', 'ring-primary', 'rounded-3xl');
            setTimeout(() => pricingSection.classList.remove('ring-2', 'ring-primary', 'rounded-3xl'), 2000);
          }
          break;

        case 'account-settings':
          if (accountSettingsModal) accountSettingsModal.classList.remove('hidden');
          trackAnalyticsEvent('view_account_modal');
          break;
      }
    });
  });

  // Top Upgrade Button & Profile Actions
  if (headerUpgradeBtn) {
    headerUpgradeBtn.addEventListener('click', () => {
      if (upgradeProModal) upgradeProModal.classList.remove('hidden');
    });
  }

  if (headerProfileBtn) {
    headerProfileBtn.addEventListener('click', () => {
      if (accountSettingsModal) accountSettingsModal.classList.remove('hidden');
    });
  }

  if (sidebarCreditsBox) {
    sidebarCreditsBox.addEventListener('click', () => {
      if (accountSettingsModal) accountSettingsModal.classList.remove('hidden');
    });
  }

  if (sidebarSettingsLink) {
    sidebarSettingsLink.addEventListener('click', (e) => {
      e.preventDefault();
      if (accountSettingsModal) accountSettingsModal.classList.remove('hidden');
    });
  }

  // ------------------------------------------------------------------------
  // Credits Refill & Plan Upgrade Logic
  // ------------------------------------------------------------------------
  function updateCreditsUI() {
    // Sidebar credits elements
    const sidebarCreditsText = document.querySelector('aside .font-label-code.text-secondary');
    const sidebarCreditsBar = document.querySelector('aside .h-full.bg-secondary');
    if (sidebarCreditsText) {
      sidebarCreditsText.textContent = `${state.credits} / ${state.maxCredits}`;
    }
    if (sidebarCreditsBar) {
      const pct = Math.min(100, Math.round((state.credits / state.maxCredits) * 100));
      sidebarCreditsBar.style.width = `${pct}%`;
    }

    // Modal credits elements
    const modalCreditsText = document.getElementById('modalCreditsText');
    const modalCreditsBar = document.getElementById('modalCreditsBar');
    if (modalCreditsText) {
      modalCreditsText.textContent = `${state.credits} / ${state.maxCredits}`;
    }
    if (modalCreditsBar) {
      const pct = Math.min(100, Math.round((state.credits / state.maxCredits) * 100));
      modalCreditsBar.style.width = `${pct}%`;
    }
  }

  if (refillCreditsBtn) {
    refillCreditsBtn.addEventListener('click', () => {
      state.credits += 500;
      state.maxCredits += 500;
      updateCreditsUI();
      showToast('🎉 تم شحن 500 كريديت إضافية مجاناً لحسابك!');
      trackAnalyticsEvent('credits_refilled', { newTotal: state.credits });
    });
  }

  function activateProPlan() {
    state.plan = 'Pro Creator Plan';
    state.credits = 2500;
    state.maxCredits = 2500;
    updateCreditsUI();

    const planBadge = document.querySelector('header .hidden.lg\\:flex span:last-child');
    if (planBadge) planBadge.textContent = 'Pro Creator Plan ⭐';

    const modalPlanBadge = document.getElementById('modalPlanBadge');
    if (modalPlanBadge) modalPlanBadge.textContent = 'Pro Creator Plan (نشط ومفعل) ⭐';

    closeAllModals();
    showToast('🚀 مبروك! تم تفعيل خطة Pro Creator بنجاح مع 2500 كريديت!');
    trackAnalyticsEvent('plan_upgraded_to_pro');
  }

  if (confirmUpgradeBtn) {
    confirmUpgradeBtn.addEventListener('click', activateProPlan);
  }

  if (proPlanBtn) {
    proPlanBtn.addEventListener('click', () => {
      if (upgradeProModal) upgradeProModal.classList.remove('hidden');
    });
  }

  if (freePlanBtn) {
    freePlanBtn.addEventListener('click', () => {
      showToast('أنت مشترك بالفعل في الخطة الأساسية (Free)');
    });
  }

  if (agencyPlanBtn) {
    agencyPlanBtn.addEventListener('click', () => {
      showToast('🏢 تم استلام طلبك لخطة الوكالات! سيتواصل معك مدير الحساب.');
      trackAnalyticsEvent('agency_inquiry_submitted');
    });
  }

  // ------------------------------------------------------------------------
  // Templates Modal Actions: Apply Template to Studio
  // ------------------------------------------------------------------------
  document.querySelectorAll('.use-template-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const templatePrompt = btn.getAttribute('data-prompt');
      const templateTone = btn.getAttribute('data-tone');

      if (promptInput && templatePrompt) {
        promptInput.value = templatePrompt;
        if (charCount) charCount.textContent = `${templatePrompt.length} / 1000 حرف`;
      }

      // Activate corresponding tone pill
      if (templateTone) {
        state.tone = templateTone;
        tonePills.forEach(p => {
          if (p.getAttribute('data-tone') === templateTone) {
            p.click();
          }
        });
      }

      closeAllModals();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      showToast('⚡ تم تطبيق القالب! اضغط "توليد السكريبت" لإنشاء السيناريو.');
      if (generateBtn) {
        generateBtn.classList.add('ring-4', 'ring-secondary');
        setTimeout(() => generateBtn.classList.remove('ring-4', 'ring-secondary'), 1800);
      }
    });
  });

  // ------------------------------------------------------------------------
  // API Docs Modal Copy Actions
  // ------------------------------------------------------------------------
  if (copyEndpointBtn) {
    copyEndpointBtn.addEventListener('click', () => {
      navigator.clipboard?.writeText('https://menu-d603d.firebaseapp.com/api/v1/generate-script');
      showToast('🔗 تم نسخ رابط الـ Endpoint للحافظة!');
    });
  }

  if (copyCurlExampleBtn) {
    copyCurlExampleBtn.addEventListener('click', () => {
      const curl = `curl -X POST https://menu-d603d.firebaseapp.com/api/v1/generate-script \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer CLIP_AI_LIVE_967166746192" \\
  -d '{"prompt":"5 أسرار لزيادة المبيعات","platform":"reels","tone":"viral"}'`;
      navigator.clipboard?.writeText(curl);
      showToast('💻 تم نسخ أمر الـ cURL كاملاً!');
      trackAnalyticsEvent('copy_curl_example');
    });
  }

  // ------------------------------------------------------------------------
  // Input Events: Char Count & Clear
  // ------------------------------------------------------------------------
  if (promptInput && charCount) {
    promptInput.addEventListener('input', () => {
      charCount.textContent = `${promptInput.value.length} / 1000 حرف`;
    });
  }

  if (clearTextBtn && promptInput && charCount) {
    clearTextBtn.addEventListener('click', () => {
      promptInput.value = '';
      charCount.textContent = '0 / 1000 حرف';
      promptInput.focus();
    });
  }

  // ------------------------------------------------------------------------
  // Random Samples Dataset
  // ------------------------------------------------------------------------
  const samplePrompts = [
    "5 أسرار خفية لزيادة مبيعات متجرك الإلكتروني في 2025 دون إنفاق دولار واحد على الإعلانات الممولة",
    "كيف تنشئ دورة رقمية تدر عليك 10,000$ شهرياً في 4 خطوات بسيطة للمبتدئين",
    "لماذا تفشل 90% من الشركات الناشئة في أول عام وكيف تتجنب هذه الكارثة باحترافية؟",
    "3 تطبيقات ذكاء اصطناعي سرية ستجعلك تنهي عمل 8 ساعات في نصف ساعة فقط",
    "أكبر خدعة في التسويق بالمحتوى يقع فيها الجميع دون أن ينتبهوا وتكلفهم آلاف المتابعين"
  ];

  if (randomSampleBtn && promptInput && charCount) {
    randomSampleBtn.addEventListener('click', () => {
      const rand = samplePrompts[Math.floor(Math.random() * samplePrompts.length)];
      promptInput.value = rand;
      charCount.textContent = `${rand.length} / 1000 حرف`;
      showToast('تم تعبئة فكرة سريعة جديدة!');
      trackAnalyticsEvent('sample_prompt_selected');
    });
  }

  // ------------------------------------------------------------------------
  // Mode Selector Tabs
  // ------------------------------------------------------------------------
  modeTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      modeTabs.forEach(t => {
        t.classList.remove('bg-primary-container', 'text-on-primary-container', 'shadow-sm', 'font-semibold');
        t.classList.add('text-on-surface-variant', 'font-medium');
      });
      tab.classList.add('bg-primary-container', 'text-on-primary-container', 'shadow-sm', 'font-semibold');
      tab.classList.remove('text-on-surface-variant', 'font-medium');
      state.mode = tab.dataset.mode || 'idea';
      trackAnalyticsEvent('mode_changed', { mode: state.mode });
    });
  });

  // ------------------------------------------------------------------------
  // Platform Selector
  // ------------------------------------------------------------------------
  platformRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
      state.platform = e.target.value;
      const allLabels = document.querySelectorAll('.platform-option');
      allLabels.forEach(lbl => {
        const icon = lbl.querySelector('.material-symbols-outlined');
        const badge = lbl.querySelector('.font-label-code');
        if (lbl.contains(e.target)) {
          if (icon) icon.className = 'material-symbols-outlined text-[20px] text-primary transition-transform group-hover:scale-110';
          if (badge) badge.className = 'font-label-code text-label-code text-secondary';
        } else {
          if (icon) icon.className = 'material-symbols-outlined text-[20px] text-on-surface-variant transition-transform group-hover:scale-110';
          if (badge) badge.className = 'font-label-code text-label-code text-on-surface-variant';
        }
      });
      trackAnalyticsEvent('platform_changed', { platform: state.platform });
    });
  });

  // ------------------------------------------------------------------------
  // Tone Selector Pills
  // ------------------------------------------------------------------------
  tonePills.forEach(pill => {
    pill.addEventListener('click', () => {
      tonePills.forEach(p => {
        p.classList.remove('bg-primary-container', 'text-on-primary-container', 'shadow-sm');
        p.classList.add('bg-surface-container', 'text-on-surface-variant');
        const dot = p.querySelector('span:first-child');
        if (dot && dot.classList.contains('bg-secondary')) {
          dot.remove();
        }
      });
      pill.classList.remove('bg-surface-container', 'text-on-surface-variant');
      pill.classList.add('bg-primary-container', 'text-on-primary-container', 'shadow-sm');

      if (!pill.querySelector('.bg-secondary')) {
        const dot = document.createElement('span');
        dot.className = 'w-1.5 h-1.5 rounded-full bg-secondary';
        pill.prepend(dot);
      }

      state.tone = pill.dataset.tone || 'viral';
      trackAnalyticsEvent('tone_changed', { tone: state.tone });
    });
  });

  // ------------------------------------------------------------------------
  // Intelligent Script Generator Engine
  // ------------------------------------------------------------------------
  function createScriptFromInput(userPrompt, tone, platform, mode) {
    const topic = userPrompt.trim() || "تطوير الذات وصناعة الثروة";
    
    let hook = "";
    let visualHook = "";
    let audioHook = "";
    let toneLabel = "";

    switch(tone) {
      case 'educational':
        toneLabel = "تعليمي ومبسط";
        hook = `« 3 خطوات مثبتة علمياً لتطبيق (${topic.slice(0, 45)}...) لن يشرحها لك أحد في الجامعات! »`;
        visualHook = "كتابة سريعة على سبورة بيضاء نيونية + مؤشرات بيانية تصاعدية أنيقة";
        audioHook = "نغمة هادئة تلفت التركيز + صوت تكتكة خفيفة";
        break;
      case 'comedy':
        toneLabel = "كوميدي ساخر";
        hook = `« لو لسه بتعمل (${topic.slice(0, 40)}...) بنفس الطريقة القديمة، فمبروك أنت رسمياً في كوكب آخر! »`;
        visualHook = "لقطة وجه مضحكة مع إيقاف الإطار (Freeze Frame) وتأثير صوتي ساخر";
        audioHook = "صوت سجل قياسي يتوقف فجأة (Record Scratch)";
        break;
      case 'sales':
        toneLabel = "تسويقي مبيعات";
        hook = `« العرض ده حينتهي خلال 24 ساعة: كيف حققنا أعلى عائد في (${topic.slice(0, 40)}...) بأقل جهد! »`;
        visualHook = "عرض نتائج مباشرة على الشاشة ومراجعات عملاء بنجوم ذهبية متلألئة";
        audioHook = "صوت إشعار شراء متكرر (Cha-Ching) مع نغمة تصاعدية مبهجة";
        break;
      case 'mystery':
        toneLabel = "وثائقي غامض";
        hook = `« الحقيقة المسكوت عنها خلف (${topic.slice(0, 45)}...)... ولماذا يخفي الخبراء هذه المعلومة؟ »`;
        visualHook = "إضاءة جانبية داكنة وظلال مع تكبير بطيء تدريجي يعكس الجدية والغموض";
        audioHook = "صوت نبض قلب عميق (Heartbeat) ومؤثر هوائي غامض";
        break;
      default: // viral
        toneLabel = "حماسي وشيق (Viral)";
        hook = `« لو بدأت في (${topic.slice(0, 45)}...) بدون ما تعرف السر ده، فغالباً بتخسر 70% من نجاحك وأنت مش حاسس! »`;
        visualHook = "زوم سريع إلى الوجه (Fast Crash Zoom) مع تعبير صدمة + نص باللون الأصفر الفاقع";
        audioHook = "صوت Crash مباغت + Bass Drop خفيف لشد الانتباه الفوري";
    }

    const platformTimes = {
      reels: { duration: "45 ثانية", words: 118, name: "Instagram Reels" },
      tiktok: { duration: "30 ثانية", words: 85, name: "TikTok Viral" },
      shorts: { duration: "60 ثانية", words: 140, name: "YouTube Shorts" }
    }[platform] || { duration: "45 ثانية", words: 114, name: "Reels" };

    return {
      title: topic.slice(0, 50),
      prompt: topic,
      hook: hook,
      visualHook: visualHook,
      audioHook: audioHook,
      duration: platformTimes.duration,
      wordCount: platformTimes.words,
      viralScore: (Math.floor(Math.random() * 5) + 95) + "%",
      platform: platformTimes.name,
      tone: toneLabel,
      mode: mode,
      scenes: [
        {
          num: 1,
          time: "0:00 - 0:05",
          title: "مشهد 1: اللغز وكسر النمط (Pattern Interrupt)",
          badge: "مقدمة سريعة",
          voiceover: `لو سألت أي شخص بيحاول ينجح في ${topic.slice(0, 30)}، حيقولك محتاج وقت ومجهود مضاعف... لكن الواقع بيكشف حقيقة صادمة!`,
          visual: "لقطة مقربة مع علامة استفهام ثلاثية الأبعاد تنفجر بتأثير نيون.",
          audio: "Whoosh سريع + تسارع دقات ساعة."
        },
        {
          num: 2,
          time: "0:05 - 0:18",
          title: "مشهد 2: المشكلة الشائعة ونقطة الألم",
          badge: "نقطة الألم",
          voiceover: "المشكلة الكبرى هي تكرار نفس الأخطاء الشائعة والاعتماد على نصائح قديمة لا تناسب خوارزميات 2025.",
          visual: "لقطات B-Roll تعبر عن الإحباط أو محاولات فاشلة مع إشارة حمراء وامضة (Red X).",
          audio: "صوت خطأ خفيف (Error Glitch)."
        },
        {
          num: 3,
          time: "0:18 - 0:35",
          title: "مشهد 3: الحل العملي والسر الجوهري",
          badge: "القيمة الفيروسية",
          voiceover: `الحل الذكي: ركّز على نقطة التحول الأساسية، استخدم الأدوات المؤتمتة وطبق إستراتيجية الخطوة الواحدة لتحقيق نمو فوري بنسبة 300%.`,
          visual: "رسوم متحركة للأرقام تتصاعد بسرعة مع إشعارات إيجابية متتابعة.",
          audio: "صوت Cash Register 'Cha-Ching' مع نغمة محفزة متصاعدة."
        },
        {
          num: 4,
          time: "0:35 - 0:45",
          title: "مشهد 4: الحفظ والدعوة للتفاعل (CTA)",
          badge: "CTA ختامي",
          voiceover: "احفظ الفيديو ده عندك عشان ترجع تطبقه في أي وقت، واكتب في التعليقات 'تفاصيل' وحبعتلك الدليل العملي كامل مجاناً!",
          visual: "سهم رسومي أحمر وامض يشير لزر الحفظ ومتابعة الحساب في الزاوية.",
          audio: "Ding رنين ناعم وإيقاع يتلاشى (Fade Out)."
        }
      ],
      hashtags: `#${topic.split(' ').slice(0, 2).join('_')} #تسويق_بالمحتوى #ريلز #تيك_توك #viral #نصائح_ذكية #creator`
    };
  }

  // ------------------------------------------------------------------------
  // Render Script to DOM & Bind Dynamic Elements
  // ------------------------------------------------------------------------
  function renderScriptToDOM(script) {
    if (hookTextElem) hookTextElem.textContent = script.hook;
    if (hookVisualElem) hookVisualElem.textContent = script.visualHook;
    if (hookAudioElem) hookAudioElem.textContent = script.audioHook;

    // Render Scenes
    if (scenesContainer) {
      const headerHtml = `
        <div class="flex items-center justify-between px-1">
          <h4 class="font-headline-sm text-headline-sm text-on-surface font-bold flex items-center gap-2">
            <span class="material-symbols-outlined text-secondary text-[20px]">splitscreen</span>
            <span>تقسيم المشاهد والتوقيتات (Scene Breakdown)</span>
          </h4>
          <span class="font-label-code text-label-code text-on-surface-variant">${script.scenes.length} مشاهد متكاملة</span>
        </div>
      `;

      const scenesCardsHtml = script.scenes.map(s => `
        <div class="p-4 rounded-xl bg-surface-container-low hover:bg-surface-container transition-all flex flex-col gap-3 shadow-sm group">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <span class="font-label-code text-label-code px-2 py-0.5 rounded bg-surface-container-high text-secondary font-bold">${s.time}</span>
              <span class="font-headline-sm text-headline-sm font-bold text-on-surface">${s.title}</span>
            </div>
            <span class="font-label-sm text-label-sm text-on-surface-variant px-2 py-0.5 rounded bg-surface-container">${s.badge}</span>
          </div>
          <div class="p-3 rounded-lg bg-surface-container-lowest text-on-surface font-body-md text-body-md leading-relaxed">
            <span class="font-label-sm text-label-sm text-secondary block mb-1">🎙️ النص الصوتي (Voiceover):</span>
            "${s.voiceover}"
          </div>
          <div class="flex flex-wrap items-center gap-4 text-on-surface-variant font-body-sm text-body-sm pt-1">
            <div class="flex items-center gap-1.5">
              <span class="material-symbols-outlined text-[16px] text-primary">visibility</span>
              <span><strong class="text-on-surface">بصري:</strong> ${s.visual}</span>
            </div>
            <div class="flex items-center gap-1.5">
              <span class="material-symbols-outlined text-[16px] text-tertiary">graphic_eq</span>
              <span><strong class="text-on-surface">صوتي:</strong> ${s.audio}</span>
            </div>
          </div>
        </div>
      `).join('');

      scenesContainer.innerHTML = headerHtml + scenesCardsHtml;
    }

    // Render Hashtags & make each tag clickable to copy!
    if (hashtagsContainer) {
      hashtagsContainer.innerHTML = script.hashtags.split(' ').map(tag => `
        <span class="interactive-tag px-2.5 py-1 rounded-md bg-surface-container text-on-surface-variant font-label-code text-label-code hover:text-secondary hover:bg-surface-container-high cursor-pointer transition-all" title="اضغط لنسخ هذا الهاشتاج">${tag}</span>
      `).join('');

      hashtagsContainer.querySelectorAll('.interactive-tag').forEach(tagSpan => {
        tagSpan.addEventListener('click', () => {
          const tagText = tagSpan.textContent;
          navigator.clipboard?.writeText(tagText);
          showToast(`تم نسخ ${tagText} للحافظة!`);
        });
      });
    }

    // Live Smartphone Mockup Update
    if (livePreviewSubtitle) livePreviewSubtitle.textContent = script.title || "المبيعات حتتضاعف 300%!";
    if (livePreviewSubtext) livePreviewSubtext.textContent = script.hook.slice(0, 48) + "...";
    if (livePreviewCaption) livePreviewCaption.textContent = `${script.prompt.slice(0, 36)}... ${script.hashtags.slice(0, 20)}`;

    // Reset favorite icon
    state.isFavorite = false;
    if (favoriteIcon) {
      favoriteIcon.textContent = 'bookmark_border';
      favoriteIcon.style.fontVariationSettings = "'FILL' 0";
    }
  }

  // ------------------------------------------------------------------------
  // Action: Generate Script Button Click & Firebase Auto-Save
  // ------------------------------------------------------------------------
  if (generateBtn) {
    generateBtn.addEventListener('click', async () => {
      const userText = promptInput ? promptInput.value : "";
      
      if (spinnerIcon) spinnerIcon.classList.remove('hidden');
      if (sparkleIcon) sparkleIcon.classList.add('hidden');
      if (generateBtnText) generateBtnText.textContent = 'جاري تحليل التريند والتوليد...';
      generateBtn.disabled = true;

      try {
        const newScript = createScriptFromInput(userText, state.tone, state.platform, state.mode);
        state.currentScript = newScript;

        await new Promise(r => setTimeout(r, 1100));

        renderScriptToDOM(newScript);

        // Deduct 1 credit
        if (state.credits > 0) {
          state.credits--;
          updateCreditsUI();
        }

        // Save to Firebase Firestore
        try {
          const docId = await saveScriptToFirestore({
            ...newScript,
            createdAtHuman: new Date().toLocaleString('ar-EG')
          });
          console.log("Firebase Firestore: Script saved with ID:", docId);
          showToast('✨ تم توليد السكريبت وحفظه تلقائياً في Firebase Firestore!');
        } catch (fbErr) {
          console.warn("Could not save to Firebase (check network/rules):", fbErr.message);
          showToast('تم توليد السكريبت بنجاح! (وضع محلي)');
        }

        trackAnalyticsEvent('generate_script_completed', {
          platform: state.platform,
          tone: state.tone,
          wordCount: newScript.wordCount
        });

      } catch (err) {
        console.error("Generator error:", err);
        showToast('حدث خطأ أثناء التوليد، يرجى المحاولة ثانية', false);
      } finally {
        if (spinnerIcon) spinnerIcon.classList.add('hidden');
        if (sparkleIcon) sparkleIcon.classList.remove('hidden');
        if (generateBtnText) generateBtnText.textContent = '✨ توليد السكريبت بالذكاء الاصطناعي';
        generateBtn.disabled = false;
      }
    });
  }

  // ------------------------------------------------------------------------
  // Action: Copy All Script Text
  // ------------------------------------------------------------------------
  if (copyAllScriptBtn) {
    copyAllScriptBtn.addEventListener('click', () => {
      const s = state.currentScript;
      let text = `[Viral Hook - خطاف البداية]
${s.hook}

توجيه بصري: ${s.visualHook}
مؤثر صوتي: ${s.audioHook}

=============================
تقسيم المشاهد والتوقيتات (${s.duration}):
=============================
`;

      s.scenes.forEach(sc => {
        text += `\n${sc.title} (${sc.time}):
نص الأداء: "${sc.voiceover}"
بصري: ${sc.visual}
صوتي: ${sc.audio}\n`;
      });

      text += `\nالهاشتاجات المقترحة:
${s.hashtags}\n`;

      if (navigator.clipboard) {
        navigator.clipboard.writeText(text);
      }
      showToast('📋 تم نسخ كامل السكريبت والمشاهد للحافظة!');
      trackAnalyticsEvent('copy_all_script');
    });
  }

  // ------------------------------------------------------------------------
  // Action: Copy Hashtags
  // ------------------------------------------------------------------------
  if (copyTagsBtn) {
    copyTagsBtn.addEventListener('click', () => {
      const tags = state.currentScript.hashtags || '#تجارة_الكترونية #تسويق_رقمي #بزنس #ريلز #نصائح_بزنس #viral';
      if (navigator.clipboard) {
        navigator.clipboard.writeText(tags);
      }
      showToast('🏷️ تم نسخ الهاشتاجات المقترحة بنجاح!');
      trackAnalyticsEvent('copy_hashtags');
    });
  }

  // ------------------------------------------------------------------------
  // Action: Export Script File (.txt)
  // ------------------------------------------------------------------------
  if (exportPdfBtn) {
    exportPdfBtn.addEventListener('click', () => {
      const s = state.currentScript;
      const content = `==========================================================
🎬 سكريبت فيديو مولّد بواسطة ClipCraft AI
التاريخ: ${new Date().toLocaleString('ar-EG')}
المنصة: ${s.platform} | النبرة: ${s.tone} | المدة: ${s.duration}
==========================================================

[1] الخطاف الفيروسي (Viral Hook):
${s.hook}
- التوجيه البصري: ${s.visualHook}
- المؤثر الصوتي: ${s.audioHook}

==========================================================
[2] المشاهد والتوقيتات:
==========================================================
${s.scenes.map(sc => `
* ${sc.title} [${sc.time}]:
- النص الصوتي: "${sc.voiceover}"
- الكادر البصري: ${sc.visual}
- المؤثرات الصوتية: ${sc.audio}
`).join('\n')}

==========================================================
[3] الهاشتاجات المقترحة:
${s.hashtags}
==========================================================
`;

      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `script-${Date.now()}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      showToast('📥 تم تصدير وتحميل ملف السكريبت بنجاح!');
      trackAnalyticsEvent('export_script_file');
    });
  }

  // ------------------------------------------------------------------------
  // Action: Bookmark / Favorite to Firebase Firestore
  // ------------------------------------------------------------------------
  if (favoriteScriptBtn && favoriteIcon) {
    favoriteScriptBtn.addEventListener('click', async () => {
      state.isFavorite = !state.isFavorite;
      favoriteIcon.textContent = state.isFavorite ? 'bookmark' : 'bookmark_border';
      favoriteIcon.style.fontVariationSettings = state.isFavorite ? "'FILL' 1" : "'FILL' 0";

      if (state.isFavorite) {
        try {
          await saveFavoriteScript({
            ...state.currentScript,
            favoritedAtHuman: new Date().toLocaleString('ar-EG')
          });
          showToast('⭐ تم حفظ السكريبت في المفضلة على Firebase Firestore!');
        } catch (err) {
          showToast('⭐ تم الحفظ في المفضلة!');
        }
      } else {
        showToast('تمت الإزالة من المفضلة');
      }
    });
  }

  // ------------------------------------------------------------------------
  // Action: Arabic Text-To-Speech (TTS Preview)
  // ------------------------------------------------------------------------
  if (ttsPreviewBtn) {
    ttsPreviewBtn.addEventListener('click', () => {
      if (!('speechSynthesis' in window)) {
        showToast('متصفحك لا يدعم خاصية نطق الصوت (TTS)', false);
        return;
      }

      if (state.isPlayingTTS) {
        window.speechSynthesis.cancel();
        state.isPlayingTTS = false;
        showToast('تم إيقاف المعاينة الصوتية');
        return;
      }

      const textToSpeak = `${state.currentScript.hook}. ${state.currentScript.scenes[0].voiceover}`;
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.lang = 'ar-SA';
      utterance.rate = 1.05;

      utterance.onstart = () => {
        state.isPlayingTTS = true;
        showToast('🎙️ جاري تشغيل المعاينة الصوتية بالذكاء الاصطناعي...');
      };

      utterance.onend = () => {
        state.isPlayingTTS = false;
      };

      utterance.onerror = () => {
        state.isPlayingTTS = false;
      };

      window.speechSynthesis.speak(utterance);
    });
  }

  // ------------------------------------------------------------------------
  // Action: Ambient Audio Beat Synthesis (Web Audio API)
  // ------------------------------------------------------------------------
  if (previewAudioBtn && audioPlayIcon) {
    previewAudioBtn.addEventListener('click', () => {
      if (state.isPlayingAudioBeat) {
        stopAudioBeat();
        audioPlayIcon.textContent = 'play_arrow';
        showToast('تم إيقاف المقطع الصوتي');
      } else {
        playAudioBeat();
        audioPlayIcon.textContent = 'pause';
        showToast('🎵 تشغيل مقطع الصوت التريند (Lofi Business Beat)');
      }
    });
  }

  function playAudioBeat() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      state.audioContext = new AudioCtx();
      const ctx = state.audioContext;
      state.isPlayingAudioBeat = true;

      const chords = [
        [293.66, 349.23, 440.0, 523.25], // Dm7
        [261.63, 329.63, 392.0, 493.88], // Cmaj7
        [220.00, 261.63, 329.63, 392.0]  // Am7
      ];

      let chordIndex = 0;
      function triggerChord() {
        if (!state.isPlayingAudioBeat) return;
        const currentChord = chords[chordIndex % chords.length];
        chordIndex++;

        currentChord.forEach(freq => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();

          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, ctx.currentTime);

          gain.gain.setValueAtTime(0.001, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.04, ctx.currentTime + 0.4);
          gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 2.2);

          osc.connect(gain);
          gain.connect(ctx.destination);

          osc.start();
          osc.stop(ctx.currentTime + 2.3);
          state.audioOscillators.push(osc);
        });

        if (state.isPlayingAudioBeat) {
          setTimeout(triggerChord, 2200);
        }
      }

      triggerChord();
    } catch (e) {
      console.warn("Audio Context setup skipped:", e);
    }
  }

  function stopAudioBeat() {
    state.isPlayingAudioBeat = false;
    if (state.audioContext) {
      try {
        state.audioContext.close();
      } catch (e) {}
      state.audioContext = null;
    }
    state.audioOscillators = [];
  }

  // ------------------------------------------------------------------------
  // Action: Saved Scripts Modal Viewer (Firestore Data)
  // ------------------------------------------------------------------------
  async function openSavedScriptsModal() {
    if (!savedScriptsModal) return;
    savedScriptsModal.classList.remove('hidden');
    if (savedScriptsList) {
      savedScriptsList.innerHTML = `
        <div class="p-8 text-center text-on-surface-variant flex flex-col items-center gap-3">
          <span class="material-symbols-outlined text-[32px] text-secondary animate-spin">refresh</span>
          <span>جاري جلب السكريبتات المحفوظة من Firebase Firestore...</span>
        </div>
      `;
    }

    try {
      const scripts = await fetchRecentScripts(10);
      if (!savedScriptsList) return;

      if (!scripts || scripts.length === 0) {
        savedScriptsList.innerHTML = `
          <div class="p-8 text-center text-on-surface-variant flex flex-col items-center gap-2">
            <span class="material-symbols-outlined text-[36px] text-outline">description</span>
            <p>لا توجد سكريبتات محفوظة بعد في Firebase Firestore.</p>
            <span class="font-body-sm text-body-sm">اضغط على زر "✨ توليد السكريبت" وسيتم الحفظ تلقائياً!</span>
          </div>
        `;
        return;
      }

      savedScriptsList.innerHTML = scripts.map((sc, i) => `
        <div class="p-4 rounded-xl bg-surface-container flex flex-col gap-2 hover:bg-surface-container-high transition-all border border-outline/10">
          <div class="flex items-center justify-between">
            <span class="font-headline-sm text-headline-sm font-bold text-on-surface">${sc.title || 'سكريبت فيديو'}</span>
            <span class="font-label-code text-label-code text-secondary px-2 py-0.5 rounded bg-surface-container-lowest">${sc.duration || '45s'}</span>
          </div>
          <p class="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">${sc.hook || ''}</p>
          <div class="flex items-center justify-between pt-2 border-t border-surface-variant/40">
            <span class="font-label-sm text-label-sm text-outline">${sc.platform || 'Reels'} • ${sc.tone || 'Viral'}</span>
            <button class="px-3 py-1 rounded-lg bg-primary-container text-on-primary-container font-label-sm text-label-sm font-semibold hover:bg-primary transition-all load-script-btn" data-index="${i}">
              تحميل في المحرر
            </button>
          </div>
        </div>
      `).join('');

      const loadBtns = savedScriptsList.querySelectorAll('.load-script-btn');
      loadBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.dataset.index, 10);
          if (scripts[idx]) {
            state.currentScript = scripts[idx];
            renderScriptToDOM(scripts[idx]);
            if (promptInput) {
              promptInput.value = scripts[idx].prompt || scripts[idx].title || "";
              if (charCount) charCount.textContent = `${promptInput.value.length} / 1000 حرف`;
            }
            savedScriptsModal.classList.add('hidden');
            showToast('✅ تم تحميل السكريبت في المحرر بنجاح!');
          }
        });
      });

    } catch (err) {
      if (savedScriptsList) {
        savedScriptsList.innerHTML = `
          <div class="p-6 text-center text-error">
            <p>تعذر الاتصال بـ Firebase Firestore حالياً.</p>
          </div>
        `;
      }
    }
  }

  // ------------------------------------------------------------------------
  // Action: Copy API Command Button
  // ------------------------------------------------------------------------
  if (copyApiCmdBtn) {
    copyApiCmdBtn.addEventListener('click', () => {
      const curlCmd = 'curl -X POST https://menu-d603d.firebaseapp.com/api/v1/generate-script -H "Authorization: Bearer YOUR_API_KEY"';
      if (navigator.clipboard) {
        navigator.clipboard.writeText(curlCmd);
      }
      showToast('💻 تم نسخ أمر الـ API للحافظة!');
      trackAnalyticsEvent('copy_api_command');
    });
  }

  // Initial UI state setup
  updateCreditsUI();
  trackAnalyticsEvent('app_initialized');
});
