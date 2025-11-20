import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { PhysicsSim } from './pages/PhysicsSim';
import { ChemistrySim } from './pages/ChemistrySim';
import { BiologySim } from './pages/BiologySim';

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/physics" element={<PhysicsSim />} />
        <Route path="/chemistry" element={<ChemistrySim />} />
        <Route path="/biology" element={<BiologySim />} />
      </Routes>
    </HashRouter>
  );
}

export default App;