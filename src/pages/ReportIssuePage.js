import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';

function ReportIssuePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [issueType, setIssueType] = useState('');
  const [description, setDescription] = useState('');
  const [reportedBy, setReportedBy] = useState('');
  const [success, setSuccess] = useState(false);

  async function handleSubmit() {
    if (!issueType || !description || !reportedBy) {
      alert('Please fill in all fields!');
      return;
    }
    await supabase.from('issues').insert({
      asset_id: id,
      reported_by: reportedBy,
      description: `${issueType}: ${description}`,
      status: 'Open',
    });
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

      <h1 style={{ fontSize: '24px', marginBottom: '30px' }}>
        🚨 Report Issue
      </h1>

      {success ? (
        <div style={{ backgroundColor: '#22c55e', padding: '20px',
          borderRadius: '10px', textAlign: 'center' }}>
          ✅ Issue reported! Redirecting...
        </div>
      ) : (
        <>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px',
              color: '#94a3b8' }}>Your Name</label>
            <input value={reportedBy}
              onChange={(e) => setReportedBy(e.target.value)}
              placeholder="Enter your name"
              style={{ width: '100%', padding: '12px', borderRadius: '8px',
                backgroundColor: '#1e293b', color: 'white',
                border: '1px solid #475569', fontSize: '16px',
                boxSizing: 'border-box' }} />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px',
              color: '#94a3b8' }}>Issue Type</label>
            <select value={issueType}
              onChange={(e) => setIssueType(e.target.value)}
              style={{ width: '100%', padding: '12px', borderRadius: '8px',
                backgroundColor: '#1e293b', color: 'white',
                border: '1px solid #475569', fontSize: '16px' }}>
              <option value=''>-- Select Issue Type --</option>
              <option value='Broken'>Broken</option>
              <option value='Missing Part'>Missing Part</option>
              <option value='Needs Cleaning'>Needs Cleaning</option>
              <option value='Not Working'>Not Working</option>
              <option value='Other'>Other</option>
            </select>
          </div>

          <div style={{ marginBottom: '30px' }}>
            <label style={{ display: 'block', marginBottom: '8px',
              color: '#94a3b8' }}>Description</label>
            <textarea value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the issue in detail..."
              rows={5}
              style={{ width: '100%', padding: '12px', borderRadius: '8px',
                backgroundColor: '#1e293b', color: 'white',
                border: '1px solid #475569', fontSize: '16px',
                boxSizing: 'border-box', resize: 'vertical' }} />
          </div>

          <button onClick={handleSubmit}
            style={{ width: '100%', padding: '14px',
              backgroundColor: '#ef4444', color: 'white',
              border: 'none', borderRadius: '10px',
              fontSize: '16px', cursor: 'pointer' }}>
            🚨 Submit Report
          </button>
        </>
      )}
    </div>
  );
}

export default ReportIssuePage;