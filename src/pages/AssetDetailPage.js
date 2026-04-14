import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';

function AssetDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [asset, setAsset] = useState(null);
  const [history, setHistory] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchAsset();
    fetchHistory();
  }, [id]);

  async function fetchAsset() {
    const { data } = await supabase
      .from('assets')
      .select('*')
      .eq('id', id)
      .single();
    setAsset(data);
  }

  async function fetchHistory() {
    const { data } = await supabase
      .from('borrow_history')
      .select('*')
      .eq('asset_id', id)
      .order('borrowed_at', { ascending: false });

    if (data) {
      const historyWithNames = await Promise.all(
        data.map(async (item) => {
          const { data: empData } = await supabase
            .from('employees')
            .select('name')
            .eq('id', item.employee_id)
            .single();
          return { ...item, employeeName: empData?.name || 'Unknown' };
        })
      );
      setHistory(historyWithNames);
    }
  }

  if (!asset) return (
    <div style={{ backgroundColor: '#0f172a', minHeight: '100vh',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: 'white' }}>
      <p>Loading asset...</p>
    </div>
  );

  const statusColor = asset.status === 'Available' ? '#22c55e' :
    asset.status === 'In Use' ? '#ef4444' : '#f59e0b';

  return (
    <div style={{ backgroundColor: '#0f172a', minHeight: '100vh',
      color: 'white', fontFamily: 'Arial', padding: '20px' }}>
      <button onClick={() => navigate('/')}
        style={{ background: 'none', border: '1px solid #475569',
          color: 'white', padding: '8px 16px', borderRadius: '8px',
          cursor: 'pointer', marginBottom: '20px' }}>
        ← Back to Scanner
      </button>

      <div style={{ backgroundColor: '#1e293b', borderRadius: '12px',
        padding: '20px', marginBottom: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between',
          alignItems: 'center', marginBottom: '10px' }}>
          <h1 style={{ fontSize: '24px', margin: 0 }}>{asset.name}</h1>
          <span style={{ backgroundColor: statusColor, color: 'white',
            padding: '4px 12px', borderRadius: '20px', fontSize: '14px' }}>
            {asset.status}
          </span>
        </div>
        <p style={{ color: '#94a3b8', margin: '4px 0' }}>📍 {asset.location}</p>
        <p style={{ color: '#94a3b8', margin: '4px 0' }}>🏷️ {asset.category}</p>
        <p style={{ color: '#94a3b8', margin: '4px 0' }}>🆔 Asset ID: {asset.id}</p>
      </div>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        {['overview', 'history'].map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            style={{ padding: '10px 20px', borderRadius: '8px', cursor: 'pointer',
              border: 'none', backgroundColor: activeTab === tab ? '#3b82f6' : '#1e293b',
              color: 'white', textTransform: 'capitalize' }}>
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={() => navigate(`/borrow/${asset.id}`)}
            style={{ flex: 1, padding: '14px', backgroundColor: '#3b82f6',
              color: 'white', border: 'none', borderRadius: '10px',
              fontSize: '16px', cursor: 'pointer' }}>
            📤 Borrow Asset
          </button>
          <button onClick={() => navigate(`/report/${asset.id}`)}
            style={{ flex: 1, padding: '14px', backgroundColor: '#ef4444',
              color: 'white', border: 'none', borderRadius: '10px',
              fontSize: '16px', cursor: 'pointer' }}>
            🚨 Report Issue
          </button>
        </div>
      )}

      {activeTab === 'history' && (
        <div>
          {history.length === 0 ? (
            <p style={{ color: '#94a3b8' }}>No borrow history yet.</p>
          ) : (
            history.map((item, index) => (
              <div key={index} style={{ backgroundColor: '#1e293b',
                borderRadius: '10px', padding: '15px', marginBottom: '10px' }}>
                <p style={{ margin: '0 0 5px', fontWeight: 'bold' }}>
                  👤 {item.employeeName}
                </p>
                <p style={{ margin: '0', color: '#94a3b8', fontSize: '14px' }}>
                  Borrowed: {new Date(item.borrowed_at).toLocaleString()}
                </p>
                <p style={{ margin: '0', color: '#94a3b8', fontSize: '14px' }}>
                  Returned: {item.returned_at ?
                    new Date(item.returned_at).toLocaleString() : '⏳ Not yet returned'}
                </p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default AssetDetailPage;