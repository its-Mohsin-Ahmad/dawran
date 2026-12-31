import React, { useState } from 'react';
import { Star, Check, EyeOff, Trash2, MessageCircle } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

export default function AdminReviews() {
  const { reviews, setReviews, logActivity } = useAdmin();
  const [replyId, setReplyId] = useState(null);
  const [replyText, setReplyText] = useState('');

  const updateStatus = (id, status) => {
    setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    logActivity(`Marked review ${id} as ${status}`, 'review');
  };

  const deleteReview = (id) => {
    setReviews((prev) => prev.filter((r) => r.id !== id));
    logActivity(`Deleted review ${id}`, 'review');
  };

  const submitReply = (id) => {
    if (!replyText.trim()) return;
    setReviews((prev) =>
      prev.map((r) => (r.id === id ? { ...r, adminReply: replyText.trim() } : r))
    );
    setReplyId(null);
    setReplyText('');
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-[#172522]">Reviews & Ratings</h1>
        <p className="text-sm text-[#718078]">
          Moderate customer reviews, verify purchases, and post official DAWRAN replies
        </p>
      </div>

      <div className="space-y-3">
        {reviews.map((r) => (
          <div
            key={r.id}
            className="bg-white rounded-2xl border border-[#E8EEEA] p-5 shadow-sm space-y-3"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[#172522] text-sm">{r.customer}</span>
                  {r.verified && (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-semibold">
                      Verified Purchase
                    </span>
                  )}
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                      r.status === 'Approved'
                        ? 'bg-[#F6E8C8] text-[#103F35]'
                        : r.status === 'Hidden'
                        ? 'bg-gray-100 text-gray-600'
                        : 'bg-amber-50 text-amber-700'
                    }`}
                  >
                    {r.status}
                  </span>
                </div>
                <p className="text-xs text-[#718078] mt-0.5">
                  {r.product} • {r.date}
                </p>
              </div>

              <div className="flex items-center gap-1 text-[#D6A642]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i < r.rating ? 'fill-[#D6A642]' : 'text-gray-200'}`}
                  />
                ))}
              </div>
            </div>

            <p className="text-sm text-[#172522]">{r.text}</p>

            {r.adminReply && (
              <div className="bg-[#F4F7F5] rounded-xl p-3 text-xs text-[#172522] border-l-2 border-[#D6A642]">
                <strong className="text-[#103F35]">DAWRAN Reply:</strong> {r.adminReply}
              </div>
            )}

            {replyId === r.id && (
              <div className="flex gap-2">
                <input
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Write official reply..."
                  className="flex-1 px-3 py-1.5 rounded-xl border border-[#E8EEEA] text-sm"
                />
                <button
                  onClick={() => submitReply(r.id)}
                  className="px-4 py-1.5 rounded-xl bg-[#103F35] text-white text-xs font-semibold"
                >
                  Post
                </button>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E8EEEA]">
              <button
                onClick={() => updateStatus(r.id, 'Approved')}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-semibold"
              >
                <Check className="w-3.5 h-3.5" /> Approve
              </button>
              <button
                onClick={() => updateStatus(r.id, 'Hidden')}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-gray-100 text-gray-700 text-xs font-semibold"
              >
                <EyeOff className="w-3.5 h-3.5" /> Hide
              </button>
              <button
                onClick={() => {
                  setReplyId(r.id);
                  setReplyText(r.adminReply || '');
                }}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-[#F4F7F5] text-[#172522] text-xs font-semibold"
              >
                <MessageCircle className="w-3.5 h-3.5" /> Reply
              </button>
              <button
                onClick={() => deleteReview(r.id)}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-red-50 text-red-700 text-xs font-semibold ml-auto"
              >
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
