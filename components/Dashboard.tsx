import React, { useState } from 'react';
import { Trip, Train, Flight } from '../types';
import { ArrowRight, Calendar, User, Search, Train as TrainIcon, ArrowLeftRight, Plane } from 'lucide-react';

interface DashboardProps {
  onSelectTrip: (trip: Trip) => void;
}

const MOCK_TRAINS: Train[] = [
  {
    id: 'ic-6120',
    type: 'train',
    number: 'IC 6120',
    name: 'Express Intercity',
    departureTime: '07:25',
    arrivalTime: '10:35',
    duration: '3h 10m',
    price1st: 48,
    price2nd: 32,
    seatsAvailable: 41,
  },
  {
    id: 'ic-3400',
    type: 'train',
    number: 'IC 3400',
    name: 'Wawel',
    departureTime: '09:15',
    arrivalTime: '12:40',
    duration: '3h 25m',
    price1st: 42,
    price2nd: 28,
    seatsAvailable: 12,
  },
  {
    id: 'ic-1200',
    type: 'train',
    number: 'EIP 1200',
    name: 'Pendolino',
    departureTime: '14:30',
    arrivalTime: '17:15',
    duration: '2h 45m',
    price1st: 85,
    price2nd: 55,
    seatsAvailable: 8,
  },
];

const MOCK_FLIGHTS: Flight[] = [
  {
    id: 'fl-230',
    type: 'flight',
    number: 'LO 3845',
    airline: 'LOT Polish',
    departureTime: '06:15',
    arrivalTime: '07:10',
    duration: '0h 55m',
    price1st: 120, // Business
    price2nd: 65,  // Economy
    seatsAvailable: 15,
  },
  {
    id: 'fl-882',
    type: 'flight',
    number: 'FR 2234',
    airline: 'Ryanair',
    departureTime: '18:45',
    arrivalTime: '19:35',
    duration: '0h 50m',
    price1st: 90, // Business
    price2nd: 35, // Economy
    seatsAvailable: 4,
  }
];

const Dashboard: React.FC<DashboardProps> = ({ onSelectTrip }) => {
  const [tripType, setTripType] = useState<'one-way' | 'round'>('one-way');
  const [mode, setMode] = useState<'train' | 'flight'>('train');
  const dates = ['20 Aug', '21 Aug', '22 Aug', '23 Aug', '24 Aug'];
  const [selectedDate, setSelectedDate] = useState('22 Aug');

  const activeData = mode === 'train' ? MOCK_TRAINS : MOCK_FLIGHTS;

  return (
    <div className="p-6 pb-24 flex flex-col h-full overflow-y-auto no-scrollbar">
      {/* Header */}
      <div className="mb-8 animate-fade-in-down">
        <h1 className="text-3xl font-bold text-white mb-1">Book Tickets</h1>
        <p className="text-zinc-400">Welcome back, <span className="text-neon-400">Jasper Collins</span></p>
      </div>

      {/* Mode Toggle */}
      <div className="flex bg-dark-800 p-1 rounded-2xl mb-6 border border-zinc-800">
        <button
          onClick={() => setMode('train')}
          className={`flex-1 py-3 rounded-xl flex items-center justify-center gap-2 font-semibold transition-all ${
            mode === 'train' ? 'bg-neon-400 text-black shadow-lg' : 'text-zinc-500 hover:text-white'
          }`}
        >
          <TrainIcon size={18} />
          Trains
        </button>
        <button
          onClick={() => setMode('flight')}
          className={`flex-1 py-3 rounded-xl flex items-center justify-center gap-2 font-semibold transition-all ${
            mode === 'flight' ? 'bg-neon-400 text-black shadow-lg' : 'text-zinc-500 hover:text-white'
          }`}
        >
          <Plane size={18} />
          Flights
        </button>
      </div>

      {/* Search Panel */}
      <div className="bg-dark-800 rounded-3xl p-6 mb-8 shadow-lg shadow-neon-900/20 border border-zinc-800">
        <div className="flex flex-col gap-4 relative">
          
          {/* Inputs */}
          <div className="space-y-4">
            <div className="relative group">
              <label className="text-xs text-zinc-500 uppercase tracking-wider ml-1 mb-1 block">From</label>
              <div className="bg-dark-900 p-4 rounded-2xl flex items-center justify-between border border-zinc-700 group-focus-within:border-neon-400 transition-colors">
                <div>
                  <div className="text-sm text-zinc-400">{mode === 'train' ? 'City' : 'Airport'}</div>
                  <div className="text-xl font-semibold text-white">Wrocław {mode === 'train' ? 'Gł.' : 'Intl'}</div>
                </div>
                <div className="text-neon-400 font-mono">WRO</div>
              </div>
            </div>

            <div className="relative flex justify-center -my-6 z-10">
               <button className="bg-dark-700 p-2 rounded-full border-4 border-dark-800 text-neon-400 hover:bg-neon-400 hover:text-black transition-all">
                 <ArrowLeftRight size={20} />
               </button>
            </div>

            <div className="relative group">
              <label className="text-xs text-zinc-500 uppercase tracking-wider ml-1 mb-1 block">To</label>
              <div className="bg-dark-900 p-4 rounded-2xl flex items-center justify-between border border-zinc-700 group-focus-within:border-neon-400 transition-colors">
                <div>
                  <div className="text-sm text-zinc-400">{mode === 'train' ? 'City' : 'Airport'}</div>
                  <div className="text-xl font-semibold text-white">Kraków {mode === 'train' ? 'Gł.' : 'Intl'}</div>
                </div>
                <div className="text-neon-400 font-mono">KRK</div>
              </div>
            </div>
          </div>

          {/* Toggles */}
          <div className="flex bg-dark-900 p-1 rounded-xl mt-2">
            <button 
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${tripType === 'one-way' ? 'bg-dark-700 text-white shadow' : 'text-zinc-500'}`}
              onClick={() => setTripType('one-way')}
            >
              One-way
            </button>
            <button 
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${tripType === 'round' ? 'bg-dark-700 text-white shadow' : 'text-zinc-500'}`}
              onClick={() => setTripType('round')}
            >
              Round trip
            </button>
          </div>

          {/* Date Selector */}
          <div className="mt-2">
            <div className="flex justify-between overflow-x-auto no-scrollbar gap-2">
              {dates.map((date) => (
                <button
                  key={date}
                  onClick={() => setSelectedDate(date)}
                  className={`flex flex-col items-center justify-center min-w-[4.5rem] py-3 rounded-2xl border transition-all ${
                    selectedDate === date 
                      ? 'bg-neon-400 border-neon-400 text-black' 
                      : 'bg-dark-900 border-zinc-800 text-zinc-400 hover:border-zinc-600'
                  }`}
                >
                  <span className="text-xs font-medium opacity-60">{date.split(' ')[0]}</span>
                  <span className="text-lg font-bold">{date.split(' ')[1]}</span>
                </button>
              ))}
            </div>
          </div>
          
          <button className="mt-4 w-full bg-neon-400 hover:bg-neon-500 text-black font-bold py-4 rounded-2xl transition-colors flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(204,255,0,0.3)]">
            <Search size={20} />
            <span>Search {mode === 'train' ? 'Trains' : 'Flights'}</span>
          </button>

        </div>
      </div>

      {/* Results */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-lg font-semibold text-white">Available {mode === 'train' ? 'Trains' : 'Flights'}</h2>
          <span className="text-xs text-zinc-500 bg-dark-800 px-2 py-1 rounded-md">{activeData.length} Results</span>
        </div>

        {activeData.map((item) => (
          <div 
            key={item.id}
            onClick={() => onSelectTrip(item)}
            className="group bg-dark-800 rounded-3xl p-5 border border-zinc-800 hover:border-neon-400/50 transition-all cursor-pointer active:scale-[0.98]"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-dark-700 flex items-center justify-center text-neon-400 group-hover:bg-neon-400 group-hover:text-black transition-colors">
                  {item.type === 'train' ? <TrainIcon size={20} /> : <Plane size={20} />}
                </div>
                <div>
                  <div className="text-white font-bold">{item.number}</div>
                  <div className="text-xs text-zinc-400">
                    {item.type === 'train' ? (item as Train).name : (item as Flight).airline}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-neon-400 font-bold text-lg">${item.price2nd}</div>
                <div className="text-xs text-zinc-500">starting price</div>
              </div>
            </div>

            <div className="flex items-center justify-between bg-dark-900/50 rounded-xl p-4 mb-3">
              <div className="text-center">
                <div className="text-lg font-bold text-white">{item.departureTime}</div>
                <div className="text-xs text-zinc-500">WRO</div>
              </div>
              
              <div className="flex flex-col items-center px-4 flex-1">
                <div className="text-xs text-zinc-500 mb-1">{item.duration}</div>
                <div className="w-full h-[2px] bg-zinc-700 relative">
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-zinc-500"></div>
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-zinc-500"></div>
                  {/* Small plane/train icon in middle of line */}
                   <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-zinc-500 bg-dark-900 px-1">
                      {item.type === 'train' ? <TrainIcon size={10} /> : <Plane size={10} className="rotate-90" />}
                   </div>
                </div>
              </div>

              <div className="text-center">
                <div className="text-lg font-bold text-white">{item.arrivalTime}</div>
                <div className="text-xs text-zinc-500">KRK</div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-zinc-400">
              <div className="flex items-center gap-1 bg-dark-900 px-2 py-1 rounded-md">
                <User size={12} />
                <span>{item.seatsAvailable} seats left</span>
              </div>
              <div className="flex items-center gap-1 bg-dark-900 px-2 py-1 rounded-md text-neon-400/80">
                <span>{item.type === 'train' ? 'First Class' : 'Business'} Available</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;