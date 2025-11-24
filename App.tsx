import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import SeatSelection from './components/SeatSelection';
import TicketView from './components/TicketView';
import AIAssistant from './components/AIAssistant';
import BookingTransition from './components/BookingTransition';
import { Screen, Trip, Seat, Booking } from './types';
import { Home, Ticket, User, Compass } from 'lucide-react';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('dashboard');
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);
  const [currentBooking, setCurrentBooking] = useState<Booking | null>(null);
  const [isBooking, setIsBooking] = useState(false);

  const handleTripSelect = (trip: Trip) => {
    setSelectedTrip(trip);
    setCurrentScreen('seat-selection');
  };

  const handleSeatConfirm = (seats: Seat[], totalPrice: number) => {
    if (!selectedTrip) return;
    
    // Create the booking object
    const newBooking: Booking = {
      id: `BK-${Math.floor(Math.random() * 10000)}`,
      trip: selectedTrip,
      seats: seats,
      date: '22 Aug 2024',
      passengerName: 'Jasper Collins',
      totalPrice: totalPrice,
      qrCodeUrl: ''
    };
    
    // Start the booking animation sequence
    setIsBooking(true);
    setCurrentBooking(newBooking);

    // After animation delay, show ticket
    setTimeout(() => {
      setIsBooking(false);
      setCurrentScreen('ticket');
    }, 3000); // 3 seconds total animation
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'dashboard':
        return <Dashboard onSelectTrip={handleTripSelect} />;
      case 'seat-selection':
        return selectedTrip ? (
          <SeatSelection 
            trip={selectedTrip} 
            onBack={() => setCurrentScreen('dashboard')}
            onConfirm={handleSeatConfirm}
          />
        ) : null;
      case 'ticket':
        return currentBooking ? (
          <TicketView 
            booking={currentBooking} 
            onClose={() => setCurrentScreen('dashboard')} 
          />
        ) : null;
      default:
        return <Dashboard onSelectTrip={handleTripSelect} />;
    }
  };

  return (
    <div className="bg-black min-h-screen flex justify-center items-center font-sans">
      {/* Mobile Device Frame Simulator (Optional visually, but good for structure) */}
      <div className="w-full max-w-md h-[100dvh] bg-dark-900 relative overflow-hidden shadow-2xl sm:rounded-[2.5rem] sm:h-[850px] sm:border-8 sm:border-zinc-800">
        
        {/* Main Content Area */}
        <div className="h-full overflow-hidden relative bg-dark-900">
           {isBooking && selectedTrip ? <BookingTransition mode={selectedTrip.type} /> : renderScreen()}
        </div>

        {/* Bottom Navigation (Only visible on Dashboard) */}
        {currentScreen === 'dashboard' && !isBooking && (
          <div className="absolute bottom-0 left-0 right-0 bg-dark-900/90 backdrop-blur-lg border-t border-zinc-800 p-4 pb-6 flex justify-around items-center z-40">
            <NavIcon icon={<Home size={24} />} active />
            <NavIcon icon={<Compass size={24} />} />
            <NavIcon icon={<Ticket size={24} />} />
            <NavIcon icon={<User size={24} />} />
          </div>
        )}

        {/* AI Assistant Overlay - Always available */}
        <AIAssistant />

      </div>
    </div>
  );
};

const NavIcon: React.FC<{ icon: React.ReactNode; active?: boolean }> = ({ icon, active }) => (
  <button className={`p-3 rounded-full transition-all ${active ? 'text-neon-400 bg-neon-400/10' : 'text-zinc-500 hover:text-zinc-300'}`}>
    {icon}
  </button>
);

export default App;