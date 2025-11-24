import React from 'react';
import { Booking } from '../types';
import { X, Share2, Download, Train, Clock, Plane } from 'lucide-react';

interface TicketViewProps {
  booking: Booking;
  onClose: () => void;
}

const TicketView: React.FC<TicketViewProps> = ({ booking, onClose }) => {
  const isFlight = booking.trip.type === 'flight';

  return (
    <div className="h-full bg-dark-900 p-6 flex flex-col relative overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-64 bg-neon-400/10 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="flex justify-between items-center mb-8 relative z-10">
        <button onClick={onClose} className="bg-dark-800 p-2 rounded-full text-white hover:bg-dark-700 transition">
          <X size={20} />
        </button>
        <h1 className="text-white font-semibold">Mobile Ticket</h1>
        <button className="bg-dark-800 p-2 rounded-full text-white hover:bg-dark-700 transition">
          <Share2 size={20} />
        </button>
      </div>

      <div className="flex-1 flex flex-col justify-center relative z-10 pb-20">
        {/* Ticket Card */}
        <div className="bg-white rounded-3xl overflow-hidden shadow-2xl">
          
          {/* Ticket Header */}
          <div className="bg-dark-800 p-6 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              {isFlight ? <Plane size={100} /> : <Train size={100} />}
            </div>
            
            <div className="flex justify-between items-start mb-6">
              <div>
                <div className="text-xs text-zinc-400 uppercase tracking-wider mb-1">From</div>
                <div className="text-xl font-bold">Wrocław {isFlight ? 'Intl' : 'Gł.'}</div>
                <div className="text-neon-400 font-mono text-sm">{booking.trip.departureTime}</div>
              </div>
              <div className="flex flex-col items-center pt-2">
                <div className="text-zinc-500 text-xs">{booking.trip.duration}</div>
                <div className="w-16 border-t-2 border-dashed border-zinc-600 my-1"></div>
                {isFlight ? <Plane size={16} className="text-zinc-400 rotate-90"/> : <Train size={16} className="text-zinc-400"/>}
              </div>
              <div className="text-right">
                <div className="text-xs text-zinc-400 uppercase tracking-wider mb-1">To</div>
                <div className="text-xl font-bold">Kraków {isFlight ? 'Intl' : 'Gł.'}</div>
                <div className="text-neon-400 font-mono text-sm">{booking.trip.arrivalTime}</div>
              </div>
            </div>

            <div className="flex justify-between items-center border-t border-zinc-700 pt-4">
              <div>
                <p className="text-xs text-zinc-500">Passenger</p>
                <p className="font-medium">{booking.passengerName}</p>
              </div>
              <div className="text-right">
                 <p className="text-xs text-zinc-500">Date</p>
                 <p className="font-medium">{booking.date}</p>
              </div>
            </div>
          </div>

          {/* Ticket Body */}
          <div className="bg-zinc-100 p-6 relative">
            {/* Cutout circles */}
            <div className="absolute -top-3 -left-3 w-6 h-6 bg-dark-900 rounded-full"></div>
            <div className="absolute -top-3 -right-3 w-6 h-6 bg-dark-900 rounded-full"></div>
            <div className="absolute top-0 left-3 right-3 border-t-2 border-dashed border-zinc-300"></div>

            <div className="flex justify-between mb-6 mt-2">
               <div className="text-center flex-1 border-r border-zinc-300">
                 <p className="text-xs text-zinc-500 uppercase mb-1">{isFlight ? 'Gate' : 'Car'}</p>
                 <p className="text-xl font-bold text-dark-900">{isFlight ? 'B2' : '15'}</p>
               </div>
               <div className="text-center flex-1 border-r border-zinc-300">
                 <p className="text-xs text-zinc-500 uppercase mb-1">{isFlight ? 'Flight' : 'Train'}</p>
                 <p className="text-xl font-bold text-dark-900">{booking.trip.number.split(' ')[1]}</p>
               </div>
               <div className="text-center flex-1">
                 <p className="text-xs text-zinc-500 uppercase mb-1">Seat</p>
                 <p className="text-xl font-bold text-dark-900 text-neon-600">{booking.seats.map(s => s.id).join(',')}</p>
               </div>
            </div>

            {/* QR Code Placeholder */}
            <div className="flex flex-col items-center justify-center gap-2 mb-4">
              <div className="bg-white p-2 rounded-xl border border-zinc-200 shadow-sm">
                 <img 
                   src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=NeonRail-Ticket-12345" 
                   alt="QR Code" 
                   className="w-40 h-40 opacity-90 mix-blend-multiply"
                 />
              </div>
              <p className="text-xs text-zinc-400 font-mono tracking-widest">TRN-2024-789456</p>
            </div>
          </div>
        </div>
      </div>

      <button className="w-full bg-dark-800 hover:bg-dark-700 text-white py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 transition-colors border border-zinc-700">
        <Download size={20} className="text-neon-400"/>
        Download PDF Ticket
      </button>
    </div>
  );
};

export default TicketView;