import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import HomePage from './pages/HomePage';
import Base64Tool from './components/tools/Base64Tool';
import ColorPickerTool from './components/tools/ColorPickerTool';
import NotesTool from './components/tools/NotesTool';
import UUIDTool from './components/tools/UUIDTool';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <div className="App min-h-screen bg-background text-foreground transition-colors duration-300">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/base64" element={<Base64Tool />} />
            <Route path="/color-picker" element={<ColorPickerTool />} />
            <Route path="/notes" element={<NotesTool />} />
            <Route path="/uuid" element={<UUIDTool />} />
          </Routes>
        </BrowserRouter>
      </div>
    </ThemeProvider>
  );
}

export default App;
