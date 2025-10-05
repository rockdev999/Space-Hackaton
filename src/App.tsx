import { Route, Routes } from 'react-router-dom';
import './App.css';
import { MainNavbar } from './components/Navbar';
import { Home } from './pages/Home';
import { System } from './pages/sections/System';
import { Gallery } from './pages/sections/Gallery';
import { Recycle } from 'lucide-react';
import { Jezero } from './pages/sections/Jezero';

function App() {
  return (
    <div className="App">
      <MainNavbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/system" element={<System />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/recycle" element={<Recycle />} />
        <Route path="/jezero" element={<Jezero />} />
      </Routes>
    </div>
  );
}

export default App;