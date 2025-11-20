'use client';

import { useState } from 'react';
import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function AIAdvisor({ learnerId }: { learnerId: number }) {
  const [advice, setAdvice] = useState('');
  const [loading, setLoading] = useState(false);

  const getAdvice = async () => {
    setLoading(true);
    setAdvice('');
    try {
      const res = await axios.get(`${API_URL}/recommendations/${learnerId}`);
      setAdvice(res.data.advice);
    } catch {
      setAdvice('Lỗi: Không thể kết nối với chuyên gia AI. Vui lòng thử lại sau.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-purple-100 shadow-sm">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-purple-800 mb-2">🤖 Trợ Lý AI Thông Minh</h2>
        <p className="text-slate-600">
          Nhận lộ trình học cá nhân hóa dựa trên tiến độ thực tế của bạn.
        </p>
      </div>

      {!advice && !loading && (
        <div className="flex justify-center">
          <button
            onClick={getAdvice}
            className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all text-lg flex items-center gap-2"
          >
            ✨ Phân Tích & Gợi Ý Lộ Trình
          </button>
        </div>
      )}

      {loading && (
        <div className="text-center py-8">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-purple-200 border-t-purple-600 mb-4"></div>
          <p className="text-purple-700 font-medium animate-pulse">AI đang phân tích hồ sơ lái xe của bạn...</p>
        </div>
      )}

      {advice && (
        <div className="bg-purple-50 p-6 rounded-xl border border-purple-200 relative">
          <div className="absolute -top-3 -left-3 bg-purple-600 text-white p-2 rounded-lg shadow-md">
            💡 Gợi Ý
          </div>
          <div className="prose prose-purple max-w-none text-slate-800 mt-2 whitespace-pre-line leading-relaxed">
            {advice}
          </div>
          <div className="mt-6 flex justify-center">
            <button
              onClick={getAdvice}
              className="text-sm text-purple-600 hover:text-purple-800 font-medium underline"
            >
              🔄 Phân tích lại
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
