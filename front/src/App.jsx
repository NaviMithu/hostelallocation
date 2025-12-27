import { useState } from 'react';
import RoomCategories from './components/RoomCategories';
import Rooms from './components/Rooms';
import Guests from './components/Guests';
import Bookings from './components/Bookings';
import Payments from './components/Payments';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('categories');

  const tabs = [
    { id: 'categories', label: 'Room Categories', component: RoomCategories },
    { id: 'rooms', label: 'Rooms', component: Rooms },
    { id: 'guests', label: 'Guests', component: Guests },
    { id: 'bookings', label: 'Bookings', component: Bookings },
    { id: 'payments', label: 'Payments', component: Payments }
  ];

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component || RoomCategories;

  return (
    <div className="app">
      <header className="app-header">
        <h1>PG/Hostel Room Allocation System</h1>
      </header>
      
      <nav className="app-nav">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`nav-button ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <main className="app-main">
        <ActiveComponent />
      </main>
    </div>
  );
}

export default App;
