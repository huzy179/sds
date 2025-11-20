'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import BookingForm from '@/components/BookingForm';
import BookingHistory from '@/components/BookingHistory';
import AIAdvisor from '@/components/AIAdvisor';

export default function Home() {
  const [learnerId, setLearnerId] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'booking' | 'advisor'>('dashboard');
  const router = useRouter();

  useEffect(() => {
    const storedId = localStorage.getItem('learnerId');
    if (!storedId) {
      router.push('/login');
    } else {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLearnerId(Number(storedId));
    }
  }, [router]);

  if (!learnerId) {
    return null;
  }

  return (
    <main className="flex min-h-screen flex-col items-center p-6 md:p-12 bg-slate-100 text-slate-900">
      <div className="w-full max-w-3xl">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">🚗 Smart Driving School</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-slate-600 bg-white px-3 py-1 rounded-full shadow-sm">
              ID: {learnerId}
            </span>
            <button 
              onClick={() => {
                localStorage.removeItem('learnerId');
                localStorage.removeItem('learnerName');
                router.push('/login');
              }}
              className="text-sm text-red-600 hover:text-red-800 font-bold"
            >
              Đăng xuất
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden min-h-[600px]">
          <div className="flex border-b border-slate-200">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex-1 py-4 text-center font-bold text-lg transition-colors ${
                activeTab === 'dashboard' 
                  ? 'bg-white text-blue-600 border-b-2 border-blue-600' 
                  : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
              }`}
            >
              📅 Lịch Của Tôi
            </button>
            <button
              onClick={() => setActiveTab('booking')}
              className={`flex-1 py-4 text-center font-bold text-lg transition-colors ${
                activeTab === 'booking' 
                  ? 'bg-white text-blue-600 border-b-2 border-blue-600' 
                  : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
              }`}
            >
              ➕ Đặt Lịch Mới
            </button>
            <button
              onClick={() => setActiveTab('advisor')}
              className={`flex-1 py-4 text-center font-bold text-lg transition-colors ${
                activeTab === 'advisor' 
                  ? 'bg-white text-purple-600 border-b-2 border-purple-600' 
                  : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
              }`}
            >
              🤖 AI Tư Vấn
            </button>
          </div>

          <div className="p-6 md:p-8">
            {activeTab === 'dashboard' && <BookingHistory learnerId={learnerId} />}
            {activeTab === 'booking' && <BookingForm learnerId={learnerId} />}
            {activeTab === 'advisor' && <AIAdvisor learnerId={learnerId} />}
          </div>
        </div>
      </div>
    </main>
  );
}