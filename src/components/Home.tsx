import { useState } from 'react';
import {
  BookOpen,
  Award,
  Sparkles,
  Brain,
  ShieldCheck,
  Zap,
  ArrowLeft,
  ExternalLink,
  CheckCircle2,
  TrendingUp,
  Users,
  Moon,
  Sun,
  Flame,
  Bookmark,
  Layers,
  HelpCircle,
  FileCheck2,
  Lock,
  ChevronDown
} from 'lucide-react';

type HomeProps = {
  onGetStarted: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
};

// Custom crisp X (Twitter) icon component
const XIcon = ({ className = 'w-5 h-5' }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
    className={`fill-current ${className}`}
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export const Home = ({ onGetStarted, darkMode, onToggleDarkMode }: HomeProps) => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const faqs = [
    {
      q: 'كيف يعمل نموذج "اقرأ واكسب" (Read-to-Earn) في IqraArena؟',
      a: 'أثناء قراءتك لأي كتاب، يسجل المتصفح مدة قراءتك لكل صفحة. يتم استخدام براهين المعرفة الصفرية (ZK-Proofs) للتحقق مشفراً من أنك قضيت وقتاً حقيقياً في القراءة دون تخطي، ومع كل صفحات تقرؤها واختبارات تجتازها، تُسجل نقاطك تلقائياً وبشكل مجاني على شبكة Celo.'
    },
    {
      q: 'هل أحتاج لشراء عملات مشفرة أو دفع رسوم غاز للبدء؟',
      a: 'لا نهائياً! IqraArena تستخدم تقنية الحسابات الذكية (EIP-7702) على شبكة Celo لرعاية جميع رسوم الغاز بالكامل. كل ما تحتاجه هو تسجيل الدخول ببريدك الإلكتروني، وستحصل على محفظة رقمية آمنة دون أي تكلفة.'
    },
    {
      q: 'ما هو دور الرفيق الذكي (AI Reading Companion)؟',
      a: 'الرفيق الذكي مدمج داخل وضع القراءة ليساعدك على فهم الأفكار العميقة، تلخيص الفصول المعقدة، شرح المفردات اللغوية الصعبة، وطرح أسئلة تفاعلية لتثبيت المعلومات وتأهيلك لحصد نقاط إضافية.'
    },
    {
      q: 'كيف يمكنني استثمار أو تحويل نقاط القراءة؟',
      a: 'النقاط المسجلة موثقة على البلوكشين وتظهر في لوحة المتصدرين العالمية، وتتيح لك فتح كتب حصرية، كسب شارات رقمية نادرة، والمشاركة في التحديات والجوائز الشهرية لمجتمع القراء.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#FFFDF9] dark:bg-[#0B0F17] text-slate-900 dark:text-slate-100 selection:bg-amber-500 selection:text-white font-sans transition-colors duration-300">
      
      {/* ─────────────────────────────────────────────────────────────
          1. STICKY GLASSMORPHIC NAVBAR
      ───────────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 bg-[#FFFDF9]/85 dark:bg-[#0B0F17]/85 backdrop-blur-md border-b border-amber-900/10 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo & Network Tag */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-amber-600 via-amber-500 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-500/25">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-black tracking-tight text-slate-950 dark:text-white">
                  Iqra<span className="text-amber-600 dark:text-amber-500">Arena</span>
                </span>
                <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  Celo Mainnet
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 hidden sm:block">
                منظومة القراءة التفاعلية والمكافآت
              </p>
            </div>
          </div>

          {/* Navigation Anchors (Desktop) */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600 dark:text-slate-300">
            <a href="#features" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">المميزات</a>
            <a href="#how-it-works" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">كيف يعمل</a>
            <a href="#zk-tech" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">تقنية ZK</a>
            <a href="#community" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">المجتمع</a>
            <a href="#faq" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">الأسئلة الشائعة</a>
          </nav>

          {/* Socials, Dark Mode & Primary CTA */}
          <div className="flex items-center gap-3">
            {/* Official Twitter / X Link */}
            <a
              href="https://x.com/iqaraarena"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="تابع IqraArena على تويتر / X"
              title="تابعنا على x.com/iqaraarena"
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:text-black dark:hover:text-white hover:border-slate-400 dark:hover:border-slate-700 transition-all shadow-sm hover:scale-105"
            >
              <XIcon className="w-4 h-4" />
            </a>

            {/* Dark Mode Toggle */}
            <button
              onClick={onToggleDarkMode}
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all shadow-sm"
              aria-label="تبديل الوضع الليلي"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Header CTA */}
            <button
              onClick={onGetStarted}
              className="relative inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 shadow-md shadow-amber-600/20 hover:shadow-lg hover:shadow-amber-600/30 transition-all transform active:scale-95 cursor-pointer"
            >
              <span>دخول / تسجيل</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* ─────────────────────────────────────────────────────────────
          2. HERO SECTION (High-Conversion, Swiss Modernist Grid)
      ───────────────────────────────────────────────────────────── */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden">
        {/* Subtle Background Glows */}
        <div className="absolute top-1/4 -right-40 w-96 h-96 bg-amber-400/15 dark:bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 -left-40 w-96 h-96 bg-orange-400/15 dark:bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Content (Arabic: Reads Right-to-Left, spans 7 cols) */}
            <div className="lg:col-span-7 text-right space-y-6">
              
              {/* Feature Pill */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-amber-500/10 text-amber-800 dark:text-amber-300 border border-amber-500/20 backdrop-blur-sm">
                <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                <span>الجيل القادم من القراءة الرقمية والمكافآت الموثقة On-Chain</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.15] text-slate-950 dark:text-white">
                حوّل وقت قراءتك إلى{' '}
                <span className="bg-gradient-to-l from-amber-600 via-orange-600 to-amber-700 bg-clip-text text-transparent">
                  معرفة موثقة
                </span>{' '}
                ومكافآت حقيقية
              </h1>

              {/* Subheading */}
              <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl font-normal">
                منصة قراءة تفاعلية تدمج بين <strong>رفيق القراءة بالذكاء الاصطناعي</strong>، تقنية <strong>براهين المعرفة الصفرية (Zero-Knowledge)</strong> لإثبات وقت القراءة بدون تتبع، ومحفظة ذكية مدمجة على <strong>شبكة Celo</strong> بدون أي رسوم غاز.
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  onClick={onGetStarted}
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl text-base sm:text-lg font-black text-white bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 hover:from-amber-700 hover:to-orange-800 shadow-xl shadow-amber-600/30 hover:shadow-2xl hover:shadow-amber-600/40 transition-all transform hover:-translate-y-0.5 active:scale-95 cursor-pointer"
                >
                  <BookOpen className="w-5 h-5" />
                  <span>ابدأ القراءة واكسب النقاط الآن</span>
                  <ArrowLeft className="w-5 h-5" />
                </button>

                <a
                  href="https://explorer.celo.org/address/0x92fee4ceb09f5da40525f833be818ca593cf82ff"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl text-base font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-all shadow-sm hover:border-amber-500/40"
                >
                  <span>العقد على Celo</span>
                  <ExternalLink className="w-4 h-4 text-slate-400" />
                </a>
              </div>

              {/* Live Trust Metrics Bar */}
              <div className="pt-8 border-t border-slate-200/80 dark:border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="space-y-0.5">
                  <p className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-mono">2,968+</p>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">معاملة موثقة On-Chain</p>
                </div>
                <div className="space-y-0.5">
                  <p className="text-2xl sm:text-3xl font-black text-amber-600 dark:text-amber-400 font-mono">100%</p>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">غاز مجاني (Gasless)</p>
                </div>
                <div className="space-y-0.5">
                  <p className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-mono">Groth16</p>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">إثبات ZK مقاوم للبوتات</p>
                </div>
                <div className="space-y-0.5">
                  <p className="text-2xl sm:text-3xl font-black text-emerald-600 dark:text-emerald-400 font-mono">Celo L2</p>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">بنية سريعة وصديقة للبيئة</p>
                </div>
              </div>
            </div>

            {/* Right Interactive Preview Card (spans 5 cols) */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                
                {/* Background Decor Frame */}
                <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/20 to-orange-500/20 rounded-[2.5rem] transform rotate-2 blur-xl" />

                {/* Main Floating Mockup Card */}
                <div className="relative bg-white dark:bg-slate-900 rounded-[2rem] border border-amber-900/10 dark:border-slate-800 shadow-2xl p-6 sm:p-8 space-y-6">
                  
                  {/* Card Header */}
                  <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-600 dark:text-amber-400">
                        <Bookmark className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-base font-bold text-slate-900 dark:text-white">مقدمة ابن خلدون</h2>
                        <p className="text-xs text-slate-400">الفصل الأول: في العمران البشري</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-700 dark:text-amber-400">
                      الصفحة 12 / 85
                    </span>
                  </div>

                  {/* Reading Snippet */}
                  <div className="bg-[#FAF7F0] dark:bg-slate-950/60 p-5 rounded-2xl border border-amber-200/40 dark:border-slate-800/80 text-sm leading-relaxed text-slate-700 dark:text-slate-300 font-serif">
                    <p className="italic">
                      "إنّ الاجتماع الإنساني ضروري، ويعبّر الحكماء عن هذا بقولهم: الإنسان مدنيّ بالطبع؛ أي لا بدّ له من الاجتماع الذي هو المدنيّة في اصطلاحهم..."
                    </p>
                  </div>

                  {/* AI Companion Floating Bubble */}
                  <div className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/30 border border-amber-200/80 dark:border-amber-800/40 rounded-2xl p-4 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-amber-600 text-white flex items-center justify-center flex-shrink-0 mt-0.5 shadow-md">
                      <Brain className="w-4 h-4" />
                    </div>
                    <div className="text-xs space-y-1">
                      <p className="font-black text-amber-950 dark:text-amber-200">رفيق القراءة الذكي (Iqra AI):</p>
                      <p className="text-amber-800/90 dark:text-amber-300/90 leading-normal">
                        يؤسس ابن خلدون هنا لعلم الاجتماع؛ حيث يرى أن الإنسان عاجز بمفرده عن تأمين غذائه ودفاعه، لذا فإن التعاون البشري ضرورة وجودية لا خيار شخصي.
                      </p>
                    </div>
                  </div>

                  {/* Progress & ZK Verified Checkpoint */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-slate-500 dark:text-slate-400">إثبات القراءة المشفر (ZK-Proof)</span>
                      <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        تم التوثيق (Groth16)
                      </span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-amber-500 to-emerald-500 rounded-full w-[85%] transition-all duration-1000" />
                    </div>
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-xs text-slate-400">المكافأة المستحقة:</span>
                      <span className="text-sm font-black text-amber-600 dark:text-amber-400 font-mono">
                        +10 نقاط (Read Points) On-Chain
                      </span>
                    </div>
                  </div>

                  {/* Micro CTA */}
                  <button
                    onClick={onGetStarted}
                    className="w-full py-3.5 rounded-xl font-black text-sm text-center text-white bg-slate-900 hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100 transition-all shadow-md active:scale-[0.99] cursor-pointer"
                  >
                    تجربة القراءة التفاعلية الآن
                  </button>

                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          3. PROBLEM VS SOLUTION (Why IqraArena?)
      ───────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-amber-500/5 border-y border-amber-900/5 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-xs font-black uppercase tracking-widest text-amber-600 dark:text-amber-500">
              التجربة الجديدة
            </h2>
            <p className="text-3xl sm:text-4xl font-black text-slate-950 dark:text-white">
              لماذا نحتاج إلى إعادة ابتكار طريقة قراءتنا للكتب؟
            </p>
            <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
              يقضي ملايين القراء ساعات طويلة في تصفح الكتب دون دافع مستمر أو مجتمع تفاعلي، بينما يعاني المؤلفون من صعوبة الوصول والتوزيع العادل.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            
            {/* The Old Way */}
            <div className="bg-white dark:bg-slate-900/60 p-8 rounded-3xl border border-red-200/50 dark:border-red-900/20 shadow-lg space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-red-500/10 text-red-600 dark:text-red-400">
                <span>المنصات التقليدية الحالية</span>
              </div>
              <ul className="space-y-4 text-slate-600 dark:text-slate-400 text-sm sm:text-base">
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-red-100 dark:bg-red-950/60 text-red-600 flex items-center justify-center font-bold text-xs mt-0.5">✕</span>
                  <span><strong>قراءة سلبية بدون تحفيز:</strong> لا توجد مكافآت أو تقدير لجهد وساعات القراءة، مما يؤدي لترك العادة سريعاً.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-red-100 dark:bg-red-950/60 text-red-600 flex items-center justify-center font-bold text-xs mt-0.5">✕</span>
                  <span><strong>عزلة القارئ:</strong> غياب أدوات المساعدة الذكية لشرح المفاهيم المعقدة في النصوص الكلاسيكية والتاريخية.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-red-100 dark:bg-red-950/60 text-red-600 flex items-center justify-center font-bold text-xs mt-0.5">✕</span>
                  <span><strong>تعقيد الويب 3 التقليدي:</strong> معظم تطبيقات البلوكشين تتطلب محفظة خارجية وتنزيل إضافات ودفع رسوم غاز باهظة.</span>
                </li>
              </ul>
            </div>

            {/* The IqraArena Way */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50/60 dark:from-slate-900 dark:to-amber-950/20 p-8 rounded-3xl border border-amber-300/50 dark:border-amber-800/40 shadow-xl space-y-6 relative overflow-hidden">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                <Sparkles className="w-3.5 h-3.5" />
                <span>تجربة IqraArena المبتكرة</span>
              </div>
              <ul className="space-y-4 text-slate-800 dark:text-slate-200 text-sm sm:text-base">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span><strong>قراءة مجزية ومحفزة:</strong> اكسب نقاط حقيقية مع كل تقدم في القراءة واختبارات قياس الفهم.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span><strong>رفيق ذكاء اصطناعي تفاعلي:</strong> يجيب على استفساراتك، يلخص الفصول، ويختبر فهمك دون مغادرة وضع القراءة.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span><strong>سلاسة مطلقة وبدون غاز (Gasless):</strong> تسجيل فوري بالبريد الإلكتروني ومحفظة مدمجة على Celo مجاناً 100%.</span>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. FOUR CORE PILLARS (Swiss Modernist Grid)
      ───────────────────────────────────────────────────────────── */}
      <section id="features" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-xs font-black uppercase tracking-widest text-amber-600 dark:text-amber-500">
              المحاور الأساسية
            </h2>
            <p className="text-3xl sm:text-5xl font-black text-slate-950 dark:text-white">
              بنية متكاملة تدمج الذكاء بالشفافية
            </p>
            <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
              صُممت منصة IqraArena لتقديم تجربة تعليمية وأدبية لا مثيل لها تجمع بين راحة القارئ وأحدث تقنيات الويب 3.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Feature 1 */}
            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xl shadow-slate-200/30 dark:shadow-none hover:border-amber-500/40 transition-all group">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Brain className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-950 dark:text-white mb-3">
                رفيق القراءة بالـ AI
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                مساعد ذكي يرافقك صفحة بصفحة؛ يلخص المعاني العميقة، يوضح الكلمات النادرة، ويختبر استيعابك الفوري لتعظيم الفائدة المكتسبة.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xl shadow-slate-200/30 dark:shadow-none hover:border-amber-500/40 transition-all group">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-950 dark:text-white mb-3">
                براهين ZK للقراءة
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                توثيق زمن القراءة عبر دوائر Circom و zkVerify. نثبت أنك قرأت دون تتبع ما قرأته، لمنع الحسابات الوهمية وحماية خصوصيتك بالكامل.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xl shadow-slate-200/30 dark:shadow-none hover:border-amber-500/40 transition-all group">
              <div className="w-14 h-14 rounded-2xl bg-orange-500/10 text-orange-600 dark:text-orange-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Zap className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-950 dark:text-white mb-3">
                محفظة مدمجة بلا رسوم
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                لا توجد حاجة لشراء عملات أو دفع رسوم غاز. محفظتك تنشأ تلقائياً عند تسجيل الدخول بالبريد الإلكتروني بفضل EIP-7702 على Celo.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xl shadow-slate-200/30 dark:shadow-none hover:border-amber-500/40 transition-all group">
              <div className="w-14 h-14 rounded-2xl bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Award className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-950 dark:text-white mb-3">
                نقاط وجوائز On-Chain
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                كل إنجاز تسجله يُثبت على البلوكشين. نافس في لوحة الشرف العالمية واستبدل نقاطك بكتب حصرية وعضويات وامتيازات رقمية.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          5. HOW IT WORKS (3 Simple Steps)
      ───────────────────────────────────────────────────────────── */}
      <section id="how-it-works" className="py-24 bg-amber-500/5 border-y border-amber-900/5 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-xs font-black uppercase tracking-widest text-amber-600 dark:text-amber-500">
              خطوات سهلة
            </h2>
            <p className="text-3xl sm:text-5xl font-black text-slate-950 dark:text-white">
              كيف تبدأ في أقل من 60 ثانية؟
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            
            {/* Step 1 */}
            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-lg relative space-y-4 text-right">
              <span className="w-12 h-12 rounded-2xl bg-amber-600 text-white font-black text-xl flex items-center justify-center shadow-lg shadow-amber-600/30">
                1
              </span>
              <h3 className="text-xl font-bold text-slate-950 dark:text-white">سجل ببريدك الإلكتروني</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                أدخل بريدك الإلكتروني لتصلك رسالة تحتوي على رمز الدخول الفوري. يتم إنشاء محفظة رقمية آمنة وممولة تلقائياً على شبكة Celo.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-lg relative space-y-4 text-right">
              <span className="w-12 h-12 rounded-2xl bg-orange-600 text-white font-black text-xl flex items-center justify-center shadow-lg shadow-orange-600/30">
                2
              </span>
              <h3 className="text-xl font-bold text-slate-950 dark:text-white">اقرأ واستمتع بالرفيق الذكي</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                تصفح روائع الكتب العربية الكلاسيكية والمعاصرة في وضع قراءة مريح وخالي من التشتت، مع شروحات ذكية تفاعلية فورية.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-lg relative space-y-4 text-right">
              <span className="w-12 h-12 rounded-2xl bg-emerald-600 text-white font-black text-xl flex items-center justify-center shadow-lg shadow-emerald-600/30">
                3
              </span>
              <h3 className="text-xl font-bold text-slate-950 dark:text-white">احصد النقاط وتصدر الترتيب</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                تُضاف النقاط تلقائياً لرصيدك On-Chain مع كل تقدم تحرزه واختبار تجتازه، لترتفع في لوحة الصدارة وتفتح مكافآت جديدة.
              </p>
            </div>

          </div>

          <div className="mt-12 text-center">
            <button
              onClick={onGetStarted}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-black text-white bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 shadow-xl shadow-amber-600/25 transition-all active:scale-95 cursor-pointer"
            >
              <span>سجل الآن مجاناً وابدأ الخطوة الأولى</span>
              <ArrowLeft className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          6. ZERO-KNOWLEDGE PROOFS EXPLAINER (Architecture)
      ───────────────────────────────────────────────────────────── */}
      <section id="zk-tech" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-950 text-white rounded-[2.5rem] p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-2xl border border-slate-800">
            
            <div className="max-w-3xl space-y-6 relative z-10 text-right">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                <Lock className="w-3.5 h-3.5" />
                <span>الخصوصية والأمان الرياضي المشفر</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-black leading-tight">
                كيف تضمن براهين المعرفة الصفرية (ZK) مكافآت حقيقية ونزيهة؟
              </h2>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                في نموذج "اقرأ واكسب"، يكمن التحدي الأكبر في منع برامج البوتات (Bots) من جمع النقاط دون قراءة حقيقية. طوّرنا في IqraArena دارة مخصصة (Circom 2.1.6) تولد إثبات Groth16 في متصفح القارئ مباشرة.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-800 space-y-2">
                  <FileCheck2 className="w-6 h-6 text-amber-400" />
                  <p className="font-bold text-white text-sm">سرية تامة</p>
                  <p className="text-xs text-slate-400 leading-normal">لا نشارك هويتك أو اختياراتك الخاصة في القراءة مع أي طرف خارجي.</p>
                </div>
                <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-800 space-y-2">
                  <Zap className="w-6 h-6 text-emerald-400" />
                  <p className="font-bold text-white text-sm">تكلفة تحقق منخفضة</p>
                  <p className="text-xs text-slate-400 leading-normal">تتحقق المنظومة من الإثبات في أجزاء من الثانية وبتكلفة شبه معدومة عبر Celo.</p>
                </div>
                <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-800 space-y-2">
                  <ShieldCheck className="w-6 h-6 text-orange-400" />
                  <p className="font-bold text-white text-sm">مقاومة الغش والبوتات</p>
                  <p className="text-xs text-slate-400 leading-normal">قيود رياضية دقيقة تثبت أن القارئ قضى وقتاً فعلياً على الصفحة قبل إرسال المكافأة.</p>
                </div>
              </div>
            </div>

            {/* Decorative background visual */}
            <div className="absolute -left-20 -bottom-20 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          7. OFFICIAL TWITTER / X COMMUNITY SECTION (Requested Focus)
      ───────────────────────────────────────────────────────────── */}
      <section id="community" className="py-20 bg-gradient-to-b from-transparent via-amber-500/5 to-transparent">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border-2 border-slate-900 dark:border-slate-700 p-8 sm:p-12 shadow-2xl relative overflow-hidden text-center space-y-6">
            
            {/* X Icon Badge */}
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-black text-white dark:bg-white dark:text-black mx-auto shadow-xl">
              <XIcon className="w-8 h-8" />
            </div>

            <div className="space-y-3 max-w-2xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-black text-slate-950 dark:text-white">
                انضم لمجتمعنا الرسمي على منصة X
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
                تابع حسابنا الرسمي <span className="font-mono font-bold text-amber-600 dark:text-amber-400">@iqaraarena</span> لمواكبة التحديات الأسبوعية للقراء، اقتراحات الكتب الجديدة، ومستجدات المنح والمكافآت.
              </p>
            </div>

            {/* Direct Twitter / X CTA Button */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
              <a
                href="https://x.com/iqaraarena"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-black text-base text-white bg-black hover:bg-slate-800 dark:bg-white dark:text-black dark:hover:bg-slate-100 shadow-xl transition-all transform hover:scale-105 active:scale-95 cursor-pointer"
              >
                <XIcon className="w-5 h-5" />
                <span>تابع @iqaraarena على X</span>
                <ExternalLink className="w-4 h-4 opacity-70" />
              </a>

              <button
                onClick={onGetStarted}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-base text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all cursor-pointer"
              >
                <span>دخول التطبيق</span>
              </button>
            </div>

            <p className="text-xs text-slate-400 font-medium">
              الرابط المعتمد والوحيد: <a href="https://x.com/iqaraarena" target="_blank" rel="noopener noreferrer" className="underline hover:text-amber-600">x.com/iqaraarena</a>
            </p>
          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          8. FAQ ACCORDION (Addressing User Doubts)
      ───────────────────────────────────────────────────────────── */}
      <section id="faq" className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-xs font-black uppercase tracking-widest text-amber-600 dark:text-amber-500">
              الأسئلة الشائعة
            </h2>
            <p className="text-3xl sm:text-4xl font-black text-slate-950 dark:text-white">
              كل ما تحتاج لمعرفته حول IqraArena
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div
                  key={index}
                  className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-sm transition-all"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full p-6 text-right flex items-center justify-between gap-4 font-bold text-base sm:text-lg text-slate-900 dark:text-white cursor-pointer select-none"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-200 flex-shrink-0 ${isOpen ? 'rotate-180 text-amber-600' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed border-t border-slate-100 dark:border-slate-800/60 pt-4">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          9. FINAL HIGH-CONVERSION CTA BANNER
      ───────────────────────────────────────────────────────────── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 rounded-[2.5rem] p-10 sm:p-16 text-center text-white shadow-2xl relative overflow-hidden space-y-8">
            
            <div className="max-w-3xl mx-auto space-y-4 relative z-10">
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-black bg-white/20 backdrop-blur-md">
                <Flame className="w-4 h-4 text-yellow-300" />
                ابدأ رحلتك المعرفية الآن
              </span>

              <h2 className="text-3xl sm:text-5xl font-black leading-tight">
                جاهز لتحويل قراءتك إلى عادة يومية مجزية؟
              </h2>

              <p className="text-amber-100 text-base sm:text-xl leading-relaxed">
                انضم إلى نخبة القراء، استمتع بكتبك المفضلة، واكسب نقاطاً حقيقية موثقة على البلوكشين مع كل صفحة تقرأها.
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={onGetStarted}
                className="px-10 py-5 rounded-2xl font-black text-lg text-amber-700 bg-white hover:bg-amber-50 shadow-2xl transition-all transform hover:scale-105 active:scale-95 cursor-pointer"
              >
                سجل دخولك مجاناً وبدون غاز
              </button>
              
              <a
                href="https://x.com/iqaraarena"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-5 rounded-2xl font-black text-lg text-white bg-black/40 hover:bg-black/60 border border-white/20 backdrop-blur-md transition-all cursor-pointer"
              >
                <XIcon className="w-5 h-5" />
                <span>تابعنا على X</span>
              </a>
            </div>

            {/* Background elements */}
            <div className="absolute -top-24 -right-24 w-72 h-72 bg-white/10 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-black/10 rounded-full blur-2xl pointer-events-none" />
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          10. PROFESSIONAL COMPREHENSIVE FOOTER
      ───────────────────────────────────────────────────────────── */}
      <footer className="bg-white dark:bg-[#070A0F] border-t border-slate-200 dark:border-slate-800/80 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            
            {/* Col 1: Brand & Mission */}
            <div className="md:col-span-2 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-600 to-orange-500 flex items-center justify-center text-white">
                  <BookOpen className="w-5 h-5" />
                </div>
                <span className="text-2xl font-black text-slate-950 dark:text-white">
                  Iqra<span className="text-amber-600">Arena</span>
                </span>
              </div>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed max-w-sm">
                منظومة القراءة التفاعلية والمكافآت الرقمية الأولى من نوعها باللغة العربية، مبنية على شبكة Celo وبراهين المعرفة الصفرية لتكريم القراء والمؤلفين.
              </p>
              <div className="flex items-center gap-3 pt-2">
                <a
                  href="https://x.com/iqaraarena"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:text-black dark:hover:text-white flex items-center justify-center border border-slate-200 dark:border-slate-800 transition-colors"
                  aria-label="Twitter / X"
                >
                  <XIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://explorer.celo.org/address/0x92fee4ceb09f5da40525f833be818ca593cf82ff"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 h-10 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:text-amber-600 flex items-center gap-2 text-xs font-mono font-bold border border-slate-200 dark:border-slate-800 transition-colors"
                  aria-label="Celo Contract"
                >
                  <span>Celo Contract</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Col 2: Quick Links */}
            <div className="space-y-3">
              <p className="font-bold text-slate-950 dark:text-white text-sm">أقسام المنصة</p>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li><a href="#features" className="hover:text-amber-600 transition-colors">المميزات الأساسية</a></li>
                <li><a href="#how-it-works" className="hover:text-amber-600 transition-colors">طريقة العمل</a></li>
                <li><a href="#zk-tech" className="hover:text-amber-600 transition-colors">تقنية ZK-Proofs</a></li>
                <li><a href="#community" className="hover:text-amber-600 transition-colors">مجتمع القراء على X</a></li>
                <li><a href="#faq" className="hover:text-amber-600 transition-colors">الأسئلة الشائعة</a></li>
              </ul>
            </div>

            {/* Col 3: Direct Community */}
            <div className="space-y-3">
              <p className="font-bold text-slate-950 dark:text-white text-sm">تواصل معنا</p>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li>
                  <a
                    href="https://x.com/iqaraarena"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:text-amber-600 transition-colors font-medium"
                  >
                    <XIcon className="w-3.5 h-3.5" />
                    <span>x.com/iqaraarena</span>
                  </a>
                </li>
                <li>
                  <span className="text-xs text-slate-400">شبكة العقد: Celo Mainnet (42220)</span>
                </li>
                <li>
                  <span className="text-xs text-slate-400">الترخيص: مفتوح المصدر (MIT)</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Legal Disclaimer Box */}
          <div className="p-6 rounded-2xl bg-amber-500/5 border border-amber-900/10 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 leading-relaxed space-y-2 text-right">
            <p className="font-bold text-slate-800 dark:text-slate-200">إشعار حقوق الملكية والمحتوى:</p>
            <p>جميع الكتب الواردة في هذه المنصة هي ملك لأصحابها أو ناشريها، وتقدم لأغراض القراءة والتعليم والاطلاع الأدبي والتاريخي. يتحمل القارئ مسؤولية التحقق من دقة أي معلومات لأي أغراض أكاديمية أو نشر لاحق.</p>
          </div>

          <div className="pt-8 border-t border-slate-200 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
            <p>© {new Date().getFullYear()} IqraArena. جميع الحقوق محفوظة.</p>
            <p className="flex items-center gap-1">
              <span>صُنعت بشغف لتعزيز ثقافة القراءة في العالم العربي</span>
              <span className="text-red-500">♥</span>
            </p>
          </div>

        </div>
      </footer>

    </div>
  );
};
