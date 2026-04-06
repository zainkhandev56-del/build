import { useState } from 'react';
import CityManager from '../components/master/CityManager';
import PartyManager from '../components/master/PartyManager';
import ItemManager from '../components/master/ItemManager';
export default function AdminMaster() {
  const [tab, setTab] = useState('cities');

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto' }}>
      <div className="page-header">
        <h1 className="page-title">Master Data</h1>
        <p className="page-subtitle">Manage cities, parties, and items</p>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        {['cities', 'parties', 'items'].map(t => (
          <button 
            key={t} 
            className={tab === t ? 'btn-primary' : 'btn-secondary'} 
            onClick={() => setTab(t)}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {tab === 'cities' && <CityManager />}
      {tab === 'parties' && <PartyManager />}
      {tab === 'items' && <ItemManager />}
    </div>
  );
}
