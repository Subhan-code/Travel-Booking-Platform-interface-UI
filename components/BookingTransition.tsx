import React, { useEffect, useState } from 'react';
import { Train, CheckCircle2, Plane } from 'lucide-react';

interface BookingTransitionProps {
  mode: 'train' | 'flight';
}

const BookingTransition: React.FC<BookingTransitionProps> = ({ mode }) => {
  const [lines, setLines] = useState<number[]>([]);
  const [status, setStatus] = useState<'traveling' | 'success'>('traveling');

  useEffect(() => {
    // Generate static array for speed lines
    setLines(Array.from({ length: 15 }, (_, i) => i));

    // Switch to success state after 2 seconds
    const timer = setTimeout(() => {
      setStatus('success');
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="h-full w-full bg-dark-900 flex flex-col items-center justify-center relative overflow-hidden z-50">
      
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-800 to-dark-900 opacity-80"></div>

      {/* Speed Lines Animation - Only visible during traveling phase */}
      {status === 'traveling' && (
        <div className="absolute inset-0 overflow-hidden perspective-[500px]">
          {lines.map((i) => (
            <div
              key={i}
              className={`absolute h-[2px] bg-gradient-to-r from-transparent via-neon-400 to-transparent rounded-full ${mode === 'train' ? 'animate-speed-line' : 'animate-speed-line'}`}
              style={{
                top: `${Math.random() * 100}%`,
                left: '0',
                right: '0',
                width: `${Math.random() * 40 + 20}%`,
                animationDuration: `${Math.random() * 0.5 + 0.3}s`,
                animationDelay: `${Math.random() * 1}s`,
                opacity: Math.random() * 0.6 + 0.1,
                // Add a slight vertical tilt for flights
                transform: mode === 'flight' ? `rotate(-${Math.random() * 5 + 5}deg)` : 'none'
              }}
            />
          ))}
          {/* Clouds for Flight */}
          {mode === 'flight' && status === 'traveling' && (
             <div className="absolute inset-0">
                <div className="absolute top-1/4 left-full w-20 h-8 bg-zinc-800 rounded-full blur-xl animate-speed-line" style={{animationDuration: '2s'}}></div>
                <div className="absolute top-2/3 left-full w-32 h-12 bg-zinc-800 rounded-full blur-xl animate-speed-line" style={{animationDuration: '1.5s', animationDelay: '0.5s'}}></div>
             </div>
          )}
        </div>
      )}

      {/* Central Icon */}
      <div className="z-10 relative flex flex-col items-center">
        <div className="relative mb-8">
          {/* Outer Glow Ring */}
          <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-neon-400/20 rounded-full blur-2xl transition-all duration-500 ${status === 'success' ? 'scale-150 bg-neon-400/30' : 'animate-pulse'}`}></div>
          
          {/* Icon Container */}
          <div className={`relative bg-dark-800 p-8 rounded-full border-4 border-neon-400 shadow-[0_0_40px_rgba(204,255,0,0.3)] transition-transform duration-500 ${status === 'traveling' ? (mode === 'train' ? 'animate-train-shake' : 'animate-bounce-slight') : 'scale-110'}`}>
            {status === 'traveling' ? (
              mode === 'train' ? <Train size={64} className="text-white" /> : <Plane size={64} className="text-white" />
            ) : (
              <CheckCircle2 size={64} className="text-neon-400 animate-fade-in-up" />
            )}
          </div>
        </div>

        {/* Text Status */}
        <div className="text-center h-20">
          <h2 className="text-2xl font-bold text-white mb-2 transition-all duration-300">
            {status === 'traveling' ? 'Finalizing Booking...' : 'Ticket Confirmed!'}
          </h2>
          <p className="text-zinc-400 text-sm animate-pulse">
            {status === 'traveling' ? (mode === 'train' ? 'Securing your seats' : 'Preparing for takeoff') : 'Enjoy your trip'}
          </p>
        </div>
      </div>
      
      {/* Footer Decoration */}
      <div className="absolute bottom-10 flex gap-2">
        <div className="w-2 h-2 bg-zinc-800 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
        <div className="w-2 h-2 bg-zinc-800 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
        <div className="w-2 h-2 bg-zinc-800 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
      </div>
    </div>
  );
};

export default BookingTransition;