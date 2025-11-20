'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface Booking {
  id: number;
  status: string;
  session: {
    startTime: string;
    endTime: string;
    instructor: {
      name: string;
    };
  };
}

export default function BookingHistory({ learnerId }: { learnerId: number }) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await axios.get(`${API_URL}/bookings/learner/${learnerId}`);
        setBookings(res.data);
      } catch {
        console.error('Failed to fetch bookings');
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, [learnerId]);

  const handleCancel = async (bookingId: number) => {
    if (!confirm('Bạn có chắc chắn muốn hủy lịch này không?')) return;
    try {
      await axios.patch(`${API_URL}/bookings/${bookingId}/cancel`);
      // Re-fetch bookings manually or trigger a refresh
      const res = await axios.get(`${API_URL}/bookings/learner/${learnerId}`);
      setBookings(res.data);
    } catch {
      alert('Hủy lịch thất bại');
    }
  };

  if (loading) return <div className="text-center p-4">Đang tải lịch sử...</div>;

  const upcoming = bookings.filter(b => new Date(b.session.startTime) > new Date() && b.status !== 'Cancelled');
  const past = bookings.filter(b => new Date(b.session.startTime) <= new Date() || b.status === 'Cancelled');

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
          📅 Lịch Sắp Tới
          <span className="text-sm font-normal bg-blue-100 text-blue-800 px-2 py-1 rounded-full">{upcoming.length}</span>
        </h3>
        {upcoming.length === 0 ? (
          <p className="text-slate-500 italic">Bạn chưa có lịch học nào sắp tới.</p>
        ) : (
          <div className="grid gap-4">
            {upcoming.map((booking) => (
              <div key={booking.id} className="bg-white p-4 rounded-xl border border-blue-200 shadow-sm hover:shadow-md transition-shadow flex justify-between items-center">
                <div>
                  <p className="font-bold text-lg text-slate-800">
                    {new Date(booking.session.startTime).toLocaleDateString('vi-VN')}
                  </p>
                  <p className="text-slate-600">
                    🕒 {new Date(booking.session.startTime).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })} - 
                       {new Date(booking.session.endTime).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
                  </p>
                  <p className="text-sm text-slate-500 mt-1">👨‍🏫 GV: {booking.session.instructor.name}</p>
                </div>
                <button
                  onClick={() => handleCancel(booking.id)}
                  className="px-4 py-2 text-sm font-bold text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                >
                  Hủy Lịch
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="pt-6 border-t border-slate-200">
        <h3 className="text-xl font-bold text-slate-700 mb-4">📜 Lịch Sử / Đã Hủy</h3>
        <div className="space-y-3 opacity-75">
          {past.map((booking) => (
            <div key={booking.id} className="bg-slate-50 p-4 rounded-lg border border-slate-200 flex justify-between items-center">
              <div>
                 <p className="font-medium text-slate-700">
                    {new Date(booking.session.startTime).toLocaleDateString('vi-VN')}
                  </p>
                  <p className="text-sm text-slate-500">
                    {new Date(booking.session.startTime).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
                  </p>
              </div>
              <div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  booking.status === 'Cancelled' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                }`}>
                  {booking.status === 'Cancelled' ? 'Đã Hủy' : 'Hoàn Thành'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
