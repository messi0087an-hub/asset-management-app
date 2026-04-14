import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';

function BorrowPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState('');
  const [asset, setAsset] = useState(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetchEmployees();
    fetchAsset();
  }, []);

  async function fetchEmployees() {
    const { data } = await supabase.from('employees').select('*');
    setEmployees(data || []);
  }

  async function fetchAsset() {
    const { data } = await supabase
      .from('assets').select('*').eq('id', id).single();
    setAsset(data);
  }

  async function handleBorrow() {
    if (!selectedEmployee) {
      alert('Please select your name first!');
      return;
    }
    await supabase.from('borrow_history').insert({
      asset_id: id,
      employee_id: selectedEmployee,
      borrowed_at: new Date().toISOString(),
    });
    await supabase.from('assets')
      .update({ status: 'In Use' }).eq('id', id);
    setSuccess(true);
    setTimeout(() => navigate(`/asset/${id}`), 2000);
  }

  async function handleReturn() {
    const { data } = await supabase
      .from('borrow_history')
      .select('*')
      .eq('asset_id', id)
      .is('returned_at', null)
      .single();
    if (data) {
      await supabase.from('borrow_history')
        .update({ returned_at: new Date().toISOString() })
        .eq('id', data.id);
      await supabase.from('assets')
        .update({ status: 'Available' }).eq('id', id);
    }
    setSuccess(true);
    setTimeout(() => navigate(`/asset/${id}`), 2000);
  }

  return (
    <div style={{ backgroundColor: '#0f172a', minHeight: '100vh',
      color: 'white', fontFamily: 'Arial', padding: '20px' }}>
      <button onClick={() => navigate(`/asset/${id}`)}
        style={{ background: 'none', border: '1px solid #475569',
          color: 'white', padding: '8px 16px', borderRadius: '8px',
          cursor: 'pointer', marginBottom: '20px' }}>
        ← Back
      </button>

      <h1 style={{ fontSize: '24px', marginBottom: '5px' }}>Borrow / Return</h1>
      {asset && <p style={{ color: '#94a3b8', marginBottom: '30px' }}>
        Asset: {asset.name}
      </p>}

      {success ? (
        <div style={{ backgroundColor: '#22c55e', padding: '20px',
          borderRadius: '10px', textAlign: 'center' }}>
          ✅ Done! Redirecting...
        </div>
      ) : (
        <>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px',
              color: '#94a3b8' }}>Select Your Name</label>
            <select value={selectedEmployee}
              onChange={(e) => setSelectedEmployee(e.target.value)}
              style={{ width: '100%', padding: '12px', borderRadius: '8px',
                backgroundColor: '#1e293b', color: 'white',
                border: '1px solid #475569', fontSize: '16px' }}>
              <option value=''>-- Select Employee --</option>
              {employees.map(emp => (
                <option key={emp.id} value={emp.id}>{emp.name}</option>
              ))}
            </select>
          </div>

          <p style={{ color: '#94a3b8', marginBottom: '20px' }}>
            🕐 {new Date().toLocaleString()}
          </p>

          <button onClick={handleBorrow}
            style={{ width: '100%', padding: '14px', backgroundColor: '#3b82f6',
              color: 'white', border: 'none', borderRadius: '10px',
              fontSize: '16px', cursor: 'pointer', marginBottom: '10px' }}>
            📤 Confirm Borrow
          </button>

          <button onClick={handleReturn}
            style={{ width: '100%', padding: '14px', backgroundColor: '#1e293b',
              color: 'white', border: '1px solid #475569', borderRadius: '10px',
              fontSize: '16px', cursor: 'pointer' }}>
            📥 Return Asset
          </button>
        </>
      )}
    </div>
  );
}

export default BorrowPage;