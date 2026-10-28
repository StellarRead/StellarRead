import { useEffect, useState } from 'react';
import { Award, BookOpen, ArrowLeft, Moon, Sun, Copy, CheckCircle, Wallet, Zap, Trophy, Send, Shield, ExternalLink, Settings, LogOut, Menu, X } from 'lucide-react';
import { web3Service, celoMainnet } from '../lib/web3';
import { client } from '../lib/thirdwebClient';
import { useActiveAccount, ConnectButton } from 'thirdweb/react';
import { prepareTransaction, toWei } from 'thirdweb';
import { sendTransaction } from 'thirdweb';

type WalletDashboardProps = {
  walletAddress: string;
  username: string;
  onBack: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
};

type BlockchainStats = {
  pagesRead: number;
  quizzesPassed: number;
  totalPoints: number;
};

type ActiveTab = 'stats' | 'wallet' | 'transactions';

export const WalletDashboard = ({ walletAddress, username, onBack, darkMode, onToggleDarkMode }: WalletDashboardProps) => {
  const account = useActiveAccount();
  const [blockchainStats, setBlockchainStats] = useState<BlockchainStats>({
    pagesRead: 0,
    quizzesPassed: 0,
    totalPoints: 0,
  });
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<ActiveTab>('stats');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Send CELO state
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const [sendSuccess, setSendSuccess] = useState<string | null>(null);

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, [walletAddress]);

  const loadDashboardData = async () => {
    if (walletAddress) {
      try {
        const userData = await web3Service.getUser(walletAddress);
        if (userData) {
          setBlockchainStats({
            pagesRead: userData.pagesRead,
            quizzesPassed: userData.quizzesPassed,
            totalPoints: userData.totalPoints,
          });
        }
      } catch (error) {
        console.error('Failed to fetch blockchain data:', error);
      }
    }
    setLoading(false);
  };

  const handleSendCelo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!account) return;

    setIsSending(true);
    setSendError(null);
    setSendSuccess(null);

    try {
      const transaction = prepareTransaction({
        to: recipient,
        value: toWei(amount),
        chain: celoMainnet,
        client,
      });

      const { transactionHash } = await sendTransaction({
        transaction,
        account,
      });

      setSendSuccess(`تم الإرسال بنجاح! الهاش: ${transactionHash}`);
      setAmount('');
      setRecipient('');
    } catch (error: any) {
      console.error('Send error:', error);
      setSendError(error.message || 'فشل في إرسال المعاملة');
    } finally {
      setIsSending(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 dark:from-gray-900 dark:via-amber-950 dark:to-gray-900 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 border-4 border-amber-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-gray-600 dark:text-gray-400 font-bold">جاري تحميل بيانات المحفظة الذكية...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFBF7] dark:bg-gray-950 text-gray-900 dark:text-gray-100 flex transition-colors duration-300">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside className={`fixed inset-y-0 right-0 z-50 w-80 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-l border-gray-200/50 dark:border-gray-800/50 p-6 flex flex-col justify-between transition-transform duration-300 lg:static lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-600 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-500/20">
                <Wallet className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-black bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">اقرأ Arena</span>
            </div>
            <button 
              onClick={() => setIsSidebarOpen(false)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg lg:hidden"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="space-y-2">
            <button
              onClick={() => { setActiveTab('stats'); setIsSidebarOpen(false); }}
              className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl font-bold transition-all ${activeTab === 'stats' ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100/50 dark:hover:bg-gray-800/50'}`}
            >
              <Trophy className="w-5 h-5" />
              <span>إحصائيات القراءة</span>
            </button>
            <button
              onClick={() => { setActiveTab('wallet'); setIsSidebarOpen(false); }}
              className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl font-bold transition-all ${activeTab === 'wallet' ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100/50 dark:hover:bg-gray-800/50'}`}
            >
              <Send className="w-5 h-5" />
              <span>إرسال العملات</span>
            </button>
            <button
              onClick={() => { setActiveTab('transactions'); setIsSidebarOpen(false); }}
              className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl font-bold transition-all ${activeTab === 'transactions' ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100/50 dark:hover:bg-gray-800/50'}`}
            >
              <Zap className="w-5 h-5" />
              <span>سجل المعاملات</span>
            </button>
          </nav>
        </div>

        <div className="space-y-4 pt-6 border-t border-gray-100 dark:border-gray-800">
          <div className="bg-amber-50 dark:bg-amber-950/30 p-4 rounded-2xl border border-amber-200/30 dark:border-amber-800/30 flex items-center gap-3">
            <Shield className="w-5 h-5 text-amber-600" />
            <div className="text-xs">
              <p className="font-bold text-amber-900 dark:text-amber-300">محفظة آمنة (Non-Custodial)</p>
              <p className="text-amber-700/80 dark:text-amber-400/80">مفتاحك مشفر بالكامل</p>
            </div>
          </div>
          
          <button
            onClick={onBack}
            className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 rounded-2xl font-bold transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>العودة للمكتبة</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        {/* Top Header */}
        <header className="sticky top-0 z-30 bg-[#FDFBF7]/80 dark:bg-gray-950/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-800/50 px-8 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl lg:hidden shadow-sm"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-black">مرحباً، {username} 👋</h1>
              <p className="text-xs font-semibold text-gray-400">شبكة Celo Mainnet</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={onToggleDarkMode}
              className="p-3 bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800/60 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-2xl transition-all shadow-sm"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </header>

        {/* Dynamic Tab Body */}
        <main className="p-8 max-w-7xl mx-auto w-full space-y-8 flex-1">
          {/* Quick Details Bar */}
          <div className="bg-white dark:bg-gray-900 p-6 rounded-[2rem] border border-gray-200/60 dark:border-gray-800/60 shadow-xl shadow-amber-500/5 flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-amber-500/10 rounded-2xl flex items-center justify-center">
                <Wallet className="w-7 h-7 text-amber-600" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400">عنوان محفظتك (Celo)</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="font-mono text-sm font-bold tracking-tight bg-gray-50 dark:bg-gray-800 px-3 py-1.5 rounded-lg border border-gray-100 dark:border-gray-700">
                    {walletAddress.slice(0, 8)}...{walletAddress.slice(-8)}
                  </span>
                  <button 
                    onClick={() => copyToClipboard(walletAddress)}
                    className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {copied ? <CheckCircle className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={`https://explorer.celo.org/address/${walletAddress}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 bg-amber-500/10 hover:bg-amber-500/20 text-amber-600 rounded-xl text-sm font-bold transition-colors"
              >
                <span>مستكشف كتل Celo</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {activeTab === 'stats' && (
            <div className="space-y-8 animate-in fade-in duration-500">
              {/* Metric Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-amber-500 to-amber-600 p-8 rounded-[2rem] text-white shadow-xl shadow-amber-500/20 relative overflow-hidden group">
                  <div className="relative z-10">
                    <p className="text-amber-100 font-bold mb-2">إجمالي النقاط المكتسبة</p>
                    <p className="text-5xl font-black">{blockchainStats.totalPoints}</p>
                    <div className="mt-4 flex items-center gap-2 text-xs font-semibold bg-white/20 w-fit px-3 py-1 rounded-full backdrop-blur-sm">
                      <Zap className="w-3.5 h-3.5 fill-current" />
                      <span>موثقة بالكامل On-chain</span>
                    </div>
                  </div>
                  <Award className="absolute -bottom-4 -left-4 w-32 h-32 text-white/10 group-hover:scale-110 transition-transform duration-500" />
                </div>

                <div className="bg-white dark:bg-gray-900 p-8 rounded-[2rem] border border-gray-200/60 dark:border-gray-800/60 shadow-xl shadow-orange-500/5 relative overflow-hidden group">
                  <div className="relative z-10">
                    <p className="text-gray-400 font-bold mb-2">الصفحات المقروءة</p>
                    <p className="text-5xl font-black text-gray-900 dark:text-white">{blockchainStats.pagesRead}</p>
                    <p className="mt-4 text-xs font-bold text-emerald-600 dark:text-emerald-400">سجل إنجازاتك الأدبية مستمر</p>
                  </div>
                  <BookOpen className="absolute -bottom-4 -left-4 w-32 h-32 text-gray-100 dark:text-gray-800 group-hover:scale-110 transition-transform duration-500" />
                </div>

                <div className="bg-white dark:bg-gray-900 p-8 rounded-[2rem] border border-gray-200/60 dark:border-gray-800/60 shadow-xl shadow-yellow-500/5 relative overflow-hidden group">
                  <div className="relative z-10">
                    <p className="text-gray-400 font-bold mb-2">الاختبارات المجتازة</p>
                    <p className="text-5xl font-black text-gray-900 dark:text-white">{blockchainStats.quizzesPassed}</p>
                    <p className="mt-4 text-xs font-bold text-amber-600">اختبرت فهمك وحصلت على مكافآت</p>
                  </div>
                  <Trophy className="absolute -bottom-4 -left-4 w-32 h-32 text-gray-100 dark:text-gray-800 group-hover:scale-110 transition-transform duration-500" />
                </div>
              </div>

              {/* Informational Banner */}
              <div className="bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 p-10 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden">
                <div className="max-w-xl relative z-10">
                  <h3 className="text-3xl font-black mb-4 leading-tight">القراءة لم تعد مجرد هواية، بل أصبحت استثماراً!</h3>
                  <p className="text-amber-50 text-lg leading-relaxed mb-8 opacity-90">نحن نؤمن بقوة المعرفة، لذا كل دقيقة تقضيها في القراءة تُترجم لعملات رقمية حقيقية في محفظتك المدارة بالكامل من قبلك.</p>
                  <button onClick={onBack} className="bg-white text-orange-600 px-8 py-4 rounded-2xl font-black hover:bg-amber-50 transition-colors shadow-xl">ابدأ رحلتك اليوم</button>
                </div>
                <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
                <Wallet className="absolute -bottom-10 -left-10 w-64 h-64 text-white/10 rotate-12" />
              </div>
            </div>
          )}

          {activeTab === 'wallet' && (
            <div className="max-w-xl animate-in slide-in-from-bottom-8 duration-700 ease-out">
              <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                <div className="p-10 border-b border-gray-100 dark:border-gray-700/50 bg-gray-50/50 dark:bg-gray-800/50">
                  <div className="w-16 h-16 bg-amber-500/10 rounded-2xl flex items-center justify-center mb-6">
                    <Send className="w-8 h-8 text-amber-600" />
                  </div>
                  <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-3">إرسال العملات</h2>
                  <p className="text-gray-500 dark:text-gray-400 leading-relaxed">قم بتحويل الـ CELO من محفظة التطبيق إلى أي محفظة خارجية على شبكة Celo بسرعة وأمان.</p>
                </div>

                <form onSubmit={handleSendCelo} className="p-10 space-y-8">
                  <div className="space-y-3">
                    <label className="text-sm font-black text-gray-700 dark:text-gray-300 uppercase tracking-widest px-1">عنوان المستلم</label>
                    <input
                      type="text"
                      required
                      value={recipient}
                      onChange={(e) => setRecipient(e.target.value)}
                      placeholder="0x..."
                      className="w-full bg-gray-50 dark:bg-gray-900 border-2 border-transparent focus:border-amber-500 rounded-2xl px-6 py-5 outline-none dark:text-white transition-all font-mono text-sm shadow-inner"
                    />
                  </div>

                  <div className="space-y-3">
                    <label className="text-sm font-black text-gray-700 dark:text-gray-300 uppercase tracking-widest px-1">المبلغ المُراد إرساله</label>
                    <div className="relative group">
                      <input
                        type="number"
                        step="0.00001"
                        required
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="0.00"
                        className="w-full bg-gray-50 dark:bg-gray-900 border-2 border-transparent focus:border-amber-500 rounded-2xl px-6 py-5 outline-none dark:text-white transition-all text-xl font-black shadow-inner"
                      />
                      <span className="absolute left-6 top-1/2 -translate-y-1/2 font-black text-gray-400 group-focus-within:text-amber-500 transition-colors">CELO</span>
                    </div>
                  </div>

                  {sendError && (
                    <div className="p-5 bg-red-50 dark:bg-red-900/10 text-red-600 dark:text-red-400 rounded-2xl text-sm font-bold border border-red-100 dark:border-red-900/20 flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-red-500" />
                      {sendError}
                    </div>
                  )}

                  {sendSuccess && (
                    <div className="p-5 bg-emerald-50 dark:bg-emerald-900/10 text-emerald-600 dark:text-emerald-400 rounded-2xl text-sm font-bold border border-emerald-100 dark:border-emerald-900/20 flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-emerald-500" />
                      {sendSuccess}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSending || !amount || !recipient}
                    className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 disabled:from-gray-300 disabled:to-gray-400 dark:disabled:from-gray-800 dark:disabled:to-gray-900 text-white font-black py-6 rounded-2xl shadow-xl shadow-amber-500/30 transition-all flex items-center justify-center gap-3 text-lg group active:scale-[0.98]"
                  >
                    {isSending ? <Loader2 className="w-6 h-6 animate-spin" /> : <Send className="w-6 h-6 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />}
                    <span>{isSending ? 'جاري توثيق المعاملة...' : 'إرسال العملات الآن'}</span>
                  </button>
                </form>
              </div>
            </div>
          )}

          {activeTab === 'transactions' && (
            <div className="py-20 animate-in fade-in zoom-in duration-700">
              <div className="max-w-md mx-auto text-center">
                <div className="w-24 h-24 bg-white dark:bg-gray-800 rounded-[2.5rem] shadow-xl flex items-center justify-center mx-auto mb-8 border border-gray-100 dark:border-gray-700 group hover:rotate-12 transition-transform duration-500">
                  <Zap className="w-12 h-12 text-amber-500" />
                </div>
                <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-4">سجل العمليات</h3>
                <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-10">قريباً ستتمكن من تتبع جميع مكافآتك وتحويلاتك مباشرة من هنا. حالياً، يمكنك تتبع كل شيء بشفافية عبر مستكشف كتل Celo.</p>
                <a
                  href={`https://explorer.celo.org/address/${walletAddress}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-2xl font-black hover:bg-gray-800 dark:hover:bg-gray-100 transition-all shadow-xl group"
                >
                  <span>فتح مستكشف الكتل</span>
                  <ExternalLink className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </a>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

// Simple Loader component for the button
const Loader2 = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56" /></svg>
);
