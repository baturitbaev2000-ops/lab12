import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="text-center mt-5">
      <h1 style={{ fontSize: '8rem', fontWeight: 'bold', color: '#dc3545' }}>404</h1>
      <h2 className="mb-3">Страница не найдена</h2>
      <p className="text-muted mb-4">Такого адреса не существует.</p>
      <Link to="/" className="btn btn-primary btn-lg">Вернуться на главную</Link>
    </div>
  );
}

export default NotFound;