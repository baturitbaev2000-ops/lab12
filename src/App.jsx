import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NavbarComponent from './components/NavbarComponent';
import Home from './pages/Home';
import CreateItem from './pages/CreateItem';
import About from './pages/About';
import NotFound from './pages/NotFound';

function App() {
  const [items, setItems] = useState([
    { id: 1, title: 'Первая карточка', description: 'Описание первого объекта.' },
    { id: 2, title: 'Вторая карточка', description: 'Описание второго объекта.' },
  ]);

  const handleAddItem = (newItem) => {
    setItems((prev) => [...prev, { ...newItem, id: Date.now() }]);
  };

  return (
    <BrowserRouter>
      <NavbarComponent />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home items={items} />} />
          <Route path="/create" element={<CreateItem onAddItem={handleAddItem} />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;