'use client';

import { useState } from 'react';
import axios from 'axios';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function BookingForm({ learnerId }: { learnerId: number }) {
  const [date, setDate] = useState(new Date());
  const [time, setTime] = useState('10:00');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');

    try {
      const dateOnly = date.toISOString().split('T')[0];
      const startTimeISO = new Date(`${dateOnly}T${time}:00.000Z`).toISOString();
      
      const payload = {
        learnerId: learnerId,
        startTime: startTimeISO,
      };

      const response = await axios.post(`${API_URL}/bookings`, payload);

      setMessage(`Đặt lịch thành công! Session ID: ${response.data.booking.sessionId}.`);
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
         setMessage(`Lỗi: ${error.response.data.message || 'Không thể đặt lịch.'}`);
      } else {
         setMessage('Lỗi không xác định khi gọi API.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-slate-200">
      <h1 className="text-3xl font-extrabold mb-8 text-center text-slate-800 tracking-tight">
        Đặt Lịch Học Lái Xe
      </h1>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-slate-50 p-5 rounded-xl border border-slate-200">
            <label className="block text-lg font-bold text-slate-700 mb-4">1. Chọn Ngày:</label>
            <div className="flex justify-center p-2 bg-white rounded-lg shadow-sm border border-slate-100">
                <Calendar 
                  onChange={(value) => setDate(value as Date)} 
                  value={date} 
                  minDate={new Date()}
                  className="react-calendar-custom text-slate-700" 
                />
            </div>
        </div>

        <div className="bg-slate-50 p-5 rounded-xl border border-slate-200">
            <label htmlFor="time" className="block text-lg font-bold text-slate-700 mb-2">2. Chọn Giờ Bắt Đầu:</label>
            <input
                id="time"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
                className="mt-1 block w-full border border-slate-300 rounded-lg shadow-sm p-3 text-lg text-slate-900 bg-white focus:ring-blue-500 focus:border-blue-500"
            />
        </div>

        <div className="p-4 bg-blue-50 rounded-xl border border-blue-100 text-blue-900">
            <p className="font-medium flex items-center justify-center gap-2">
              <span>Học viên:</span>
              <span className="font-bold text-xl bg-white px-3 py-1 rounded shadow-sm text-blue-700">{learnerId}</span>
            </p>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-4 px-6 border border-transparent rounded-xl shadow-lg text-lg font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:-translate-y-0.5"
        >
          {isLoading ? '⏳ Đang xử lý...' : '📅 Xác Nhận Đặt Lịch'}
        </button>
      </form>

      {message && (
        <div className={`mt-6 p-4 rounded-xl border-l-4 shadow-sm ${message.startsWith('Lỗi') ? 'bg-red-50 border-red-500 text-red-800' : 'bg-green-50 border-green-500 text-green-800'}`}>
          <p className="font-bold text-center text-lg">{message}</p>
        </div>
      )}
    </div>
  );
}