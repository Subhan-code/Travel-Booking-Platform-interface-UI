import React, { useState, useEffect } from 'react';
import { Trip, Seat } from '../types';
import { ArrowLeft, Briefcase, Check, ArrowRight, Plane, Train } from 'lucide-react';

interface SeatSelectionProps {
  trip: Trip;
  onBack: () => void;
  onConfirm: (seats: Seat[], totalPrice: number) => void;
}

const SeatSelection: React.FC<SeatSelectionProps> = ({ trip, onBack, onConfirm }) => {
  const [selectedClass, setSelectedClass] = useState<'1st' | '2nd'>('1st');
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [addLuggage, setAddLuggage] = useState(false);

  // Mock seats data generation
  const [seats, setSeats] = useState<Seat[]>([]);

  useEffect(() => {
    const newSeats: Seat[] = [];
    // Generate layout
    // For flights, let's assume 3-3 layout for visual difference? 
    // Or keep consistent for demo simplicity but change labels.
    // Let's keep the layout simple: 1-2 for premium, 2-2 for standard/economy demo logic
    
    const rows = 8;
    for (let r = 1; r <= rows; r++) {
      // Left side
      newSeats.push({ id: `${r}A`, row: r, col: 'A', isBooked: Math.random() < 0.3, type: 'standard', class: '1st' });
      // Right side
      newSeats.push({ id: `${r}B`, row: r, col: 'B', isBooked: Math.random() < 0.3, type: 'standard', class: '1st' });
      newSeats.push({ id: `${r}C`, row: r, col: 'C', isBooked: Math.random() < 0.4, type: 'standard', class: '1st' });
    }
    setSeats(newSeats);
  }, [trip]);

  const toggleSeat = (seatId: string) => {
    const seat = seats.find(s => s.id === seatId);
    if (!seat || seat.isBooked) return;

    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(id => id !== seatId));
    } else {
      // Only allow max 1 for this demo
      setSelectedSeats([seatId]);
    }
  };

  const basePrice = selectedClass === '1st' ? trip.price1st : trip.price2nd;
  const extrasPrice = addLuggage ? (trip.type === 'flight' ? 25 : 8) : 0;
  const totalPrice = (basePrice * (selectedSeats.length || 1)) + extrasPrice;

  const isFlight = trip.type === 'flight';
  const labelClass1 = isFlight ? "Business" : "1st Class";
  const labelClass2 = isFlight ? "Economy" : "2nd Class";
  const vehicleName = isFlight ? "Boeing 787" : "Car 15";

  return (
    <div className="h-full flex flex-col bg-dark-900 relative">
      {/* Header */}
      <div className="p-6 flex items-center gap-4">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-dark-800 text-white">
          <ArrowLeft size={24} />
        </button>
        <div>
          <h2 className="text-lg font-bold text-white">Wrocław <span className="text-zinc-500 mx-1">→</span> Kraków</h2>
          <p className="text-xs text-zinc-400">22 Aug at {trip.departureTime} • {trip.number}</p>
        </div>
      </div>

      {/* Class Selector */}
      <div className="px-6 mb-6">
        <div className="flex bg-dark-800 p-1 rounded-2xl">
          <button
            onClick={() => setSelectedClass('1st')}
            className={`flex-1 py-3 px-4 rounded-xl flex flex-col items-center transition-all ${selectedClass === '1st' ? 'bg-neon-400 text-black shadow-lg' : 'text-zinc-400 hover:text-white'}`}
          >
            <span className="text-sm font-bold">{labelClass1}</span>
            <span className={`text-xs ${selectedClass === '1st' ? 'text-black/70' : 'text-zinc-500'}`}>${trip.price1st}</span>
          </button>
          <button
            onClick={() => setSelectedClass('2nd')}
            className={`flex-1 py-3 px-4 rounded-xl flex flex-col items-center transition-all ${selectedClass === '2nd' ? 'bg-neon-400 text-black shadow-lg' : 'text-zinc-400 hover:text-white'}`}
          >
            <span className="text-sm font-bold">{labelClass2}</span>
            <span className={`text-xs ${selectedClass === '2nd' ? 'text-black/70' : 'text-zinc-500'}`}>${trip.price2nd}</span>
          </button>
        </div>
      </div>

      {/* Seat Map Container */}
      <div className="flex-1 overflow-y-auto relative bg-dark-900 rounded-t-[3rem] border-t border-zinc-800 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
        
        {/* Car Shape Decoration */}
        <div className="sticky top-0 z-10 flex flex-col items-center pt-6 pb-2 bg-dark-900/95 backdrop-blur-sm">
           <div className="text-zinc-500 text-xs uppercase tracking-[0.2em] mb-1">{vehicleName} • Quiet Zone</div>
           {isFlight ? <Plane className="text-zinc-700 rotate-180" size={16}/> : <Train className="text-zinc-700" size={16}/>}
        </div>

        <div className="px-12 py-4 pb-32">
           <div className="grid grid-cols-[1fr_auto_1fr] gap-x-8 gap-y-4 max-w-xs mx-auto">
              {/* A column */}
              <div className="flex flex-col gap-4">
                {seats.filter(s => s.col === 'A').map(seat => (
                  <SeatButton 
                    key={seat.id} 
                    seat={seat} 
                    isSelected={selectedSeats.includes(seat.id)} 
                    onClick={() => toggleSeat(seat.id)} 
                  />
                ))}
              </div>

              {/* Aisle */}
              <div className="w-8 flex justify-center text-zinc-800 text-xs font-mono opacity-20 pt-2">
                  {Array.from({length: 8}).map((_, i) => <div key={i} className="h-[52px] border-r border-dashed border-current"></div>)}
              </div>

              {/* B & C Columns */}
              <div className="flex flex-col gap-4">
                 {Array.from({length: 8}).map((_, i) => {
                   const row = i + 1;
                   const seatB = seats.find(s => s.row === row && s.col === 'B');
                   const seatC = seats.find(s => s.row === row && s.col === 'C');
                   return (
                     <div key={row} className="flex gap-2">
                        {seatB && <SeatButton seat={seatB} isSelected={selectedSeats.includes(seatB.id)} onClick={() => toggleSeat(seatB.id)} />}
                        {seatC && <SeatButton seat={seatC} isSelected={selectedSeats.includes(seatC.id)} onClick={() => toggleSeat(seatC.id)} />}
                     </div>
                   )
                 })}
              </div>
           </div>
        </div>
      </div>

      {/* Bottom Action Sheet */}
      <div className="absolute bottom-0 left-0 right-0 bg-dark-800 rounded-t-3xl p-6 shadow-[0_-10px_40px_rgba(0,0,0,0.8)] border-t border-zinc-700">
        
        {/* Extras */}
        <div className="flex items-center justify-between mb-6 p-3 bg-dark-900 rounded-xl border border-zinc-800">
           <div className="flex items-center gap-3">
              <div className="bg-zinc-800 p-2 rounded-lg text-zinc-400">
                <Briefcase size={18} />
              </div>
              <div>
                <div className="text-sm text-white font-medium">Extra Luggage</div>
                <div className="text-xs text-zinc-500">Over 20kg</div>
              </div>
           </div>
           <div className="flex items-center gap-3">
              <span className="text-sm text-white font-mono">+${isFlight ? '25' : '8'}</span>
              <button 
                onClick={() => setAddLuggage(!addLuggage)}
                className={`w-6 h-6 rounded-full border flex items-center justify-center transition-all ${addLuggage ? 'bg-neon-400 border-neon-400 text-black' : 'border-zinc-600 text-transparent'}`}
              >
                <Check size={14} strokeWidth={3} />
              </button>
           </div>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="text-zinc-400 text-sm">Total Price</span>
            <span className="text-3xl font-bold text-white">${totalPrice.toFixed(2)}</span>
          </div>
          <button 
            disabled={selectedSeats.length === 0}
            onClick={() => onConfirm(seats.filter(s => selectedSeats.includes(s.id)), totalPrice)}
            className={`flex-1 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 ${
              selectedSeats.length > 0 
                ? 'bg-neon-400 hover:bg-neon-500 text-black shadow-[0_0_20px_rgba(204,255,0,0.4)]' 
                : 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
            }`}
          >
            Buy Ticket
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

const SeatButton: React.FC<{ seat: Seat; isSelected: boolean; onClick: () => void }> = ({ seat, isSelected, onClick }) => {
  // Styles
  const baseStyles = "w-10 h-10 rounded-lg flex items-center justify-center text-xs font-medium transition-all duration-300 relative";
  
  let statusStyles = "";
  if (seat.isBooked) {
    statusStyles = "bg-zinc-800 text-zinc-600 cursor-not-allowed"; // Booked
  } else if (isSelected) {
    statusStyles = "bg-neon-400 text-black shadow-[0_0_15px_rgba(204,255,0,0.6)] scale-110 z-10 border-2 border-neon-400"; // Selected
  } else {
    statusStyles = "bg-dark-700 border border-zinc-600 text-zinc-400 hover:border-neon-400 hover:text-neon-400 cursor-pointer"; // Available
  }

  return (
    <button 
      onClick={onClick}
      className={`${baseStyles} ${statusStyles}`}
      disabled={seat.isBooked}
    >
      {seat.id}
      {/* Top accent line for chair look */}
      {!isSelected && !seat.isBooked && (
        <div className="absolute -top-1 left-1 right-1 h-1 bg-zinc-700 rounded-t-sm"></div>
      )}
    </button>
  );
};

export default SeatSelection;