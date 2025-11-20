'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function LoginPage() {
  const [learnerId, setLearnerId] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // Call API to verify ID
      const response = await axios.post(`${API_URL}/learners/login`, {
        id: learnerId
      });

      if (response.data) {
        // Save to localStorage
        localStorage.setItem('learnerId', response.data.id.toString());
        localStorage.setItem('learnerName', response.data.name);
        
        // Redirect to home
        router.push('/');
      }
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.status === 404) {
        setError('Không tìm thấy Học viên với ID này.');
      } else {
        setError('Đã có lỗi xảy ra. Vui lòng thử lại.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 bg-slate-100 text-slate-900">
      <div className="w-full max-w-md p-8 bg-white shadow-xl rounded-2xl border border-slate-200">
        <h1 className="text-3xl font-extrabold mb-8 text-center text-slate-800 tracking-tight">
          Đăng Nhập
        </h1>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label htmlFor="learnerId" className="block text-lg font-bold text-slate-700 mb-2">
              Nhập Mã Học Viên (ID):
            </label>
            <input
              id="learnerId"
              type="number"
              value={learnerId}
              onChange={(e) => setLearnerId(e.target.value)}
              placeholder="Ví dụ: 1"
              required
              className="mt-1 block w-full border border-slate-300 rounded-lg shadow-sm p-3 text-lg text-slate-900 bg-white focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 px-6 border border-transparent rounded-xl shadow-lg text-lg font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:-translate-y-0.5"
          >
            {isLoading ? '⏳ Đang kiểm tra...' : '🚀 Đăng Nhập'}
          </button>
        </form>

        {error && (
          <div className="mt-6 p-4 rounded-xl border-l-4 shadow-sm bg-red-50 border-red-500 text-red-800">
            <p className="font-bold text-center">{error}</p>
          </div>
        )}
        
        <div className="mt-6 text-center text-sm text-slate-500">
          <p>Gợi ý: Sử dụng ID <strong>1</strong> để test.</p>
        </div>
      </div>
    </main>
  );
}
