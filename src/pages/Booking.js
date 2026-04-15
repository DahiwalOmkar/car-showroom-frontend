import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

function Booking() {
  const { carId } = useParams();
  const navigate = useNavigate();
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post('http://localhost:8000/api/bookings/', {
        car: carId,
        booking_date: date
      }, { withCredentials: true });
      
      setMessage('🎉 Your test drive has been booked successfully!');
      setTimeout(() => navigate('/cars'), 2500);
    } catch (err) {
      setMessage('❌ Something went wrong. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center py-12">
      <div className="max-w-2xl w-full bg-zinc-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-12">
        <h2 className="text-4xl font-bold text-white text-center">Book Your Test Drive</h2>
        <p className="text-zinc-400 text-center mt-3">Experience the luxury in person</p>

        <form onSubmit={handleSubmit} className="mt-10 space-y-8">
          <div>
            <label className="block text-zinc-400 mb-3">Preferred Date</label>
            <input 
              type="date" 
              value={date} 
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-white/10 border border-white/20 rounded-2xl px-6 py-5 text-white focus:border-amber-400 outline-none"
              required 
            />
          </div>

          <div>
            <label className="block text-zinc-400 mb-3">Preferred Time</label>
            <select 
              value={time} 
              onChange={(e) => setTime(e.target.value)}
              className="w-full bg-white/10 border border-white/20 rounded-2xl px-6 py-5 text-white focus:border-amber-400 outline-none"
              required
            >
              <option value="">Select Time Slot</option>
              <option value="10:00">10:00 AM</option>
              <option value="11:00">11:00 AM</option>
              <option value="12:00">12:00 PM</option>
              <option value="14:00">02:00 PM</option>
              <option value="15:00">03:00 PM</option>
              <option value="16:00">04:00 PM</option>
            </select>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-6 bg-gradient-to-r from-amber-400 to-yellow-400 text-zinc-950 text-2xl font-bold rounded-3xl hover:scale-105 transition-all disabled:opacity-50"
          >
            {loading ? 'Booking...' : 'Confirm Test Drive'}
          </button>
        </form>

        {message && (
          <div className="mt-6 p-4 bg-emerald-400/10 border border-emerald-400 text-emerald-400 rounded-2xl text-center">
            {message}
          </div>
        )}
      </div>
    </div>
  );
}

export default Booking;