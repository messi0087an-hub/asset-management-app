import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { useEffect } from 'react';

function ScannerPage() {
  const navigate = useNavigate();
  const [error, setError] = useState('');

  useEffect(() => {
    const scanner = new Html5QrcodeScanner('reader', {
      qrbox: { width: 250, height: 250 },
      fps: 10,
    });

    scanner.render(
      (result) => {
        scanner.clear();
        navigate(`/asset/${result}`);
      },
      (err) => {
        setError('Could not scan. Please try again.');
      }
    );

    return () => scanner.clear();
  }, [navigate]);

  return (
    <div style={{
      backgroundColor: '#0f172a',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontFamily: 'Arial'
    }}>
      <h1 style={{ fontSize: '24px', marginBottom: '10px' }}>
        📷 Scan Asset QR Code
      </h1>
      <p style={{ color: '#94a3b8', marginBottom: '30px' }}>
        Point your camera at the QR code on the asset
      </p>
      <div id="reader" style={{ width: '300px' }}></div>
      {error && <p style={{ color: 'red', marginTop: '20px' }}>{error}</p>}
    </div>
  );
}

export default ScannerPage;