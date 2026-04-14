import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ScannerPage from './pages/ScannerPage';
import AssetDetailPage from './pages/AssetDetailPage';
import BorrowPage from './pages/BorrowPage';
import ReportIssuePage from './pages/ReportIssuePage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ScannerPage />} />
        <Route path="/asset/:id" element={<AssetDetailPage />} />
        <Route path="/borrow/:id" element={<BorrowPage />} />
        <Route path="/report/:id" element={<ReportIssuePage />} />
      </Routes>
    </Router>
  );
}

export default App;