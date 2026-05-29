import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Button, Card } from 'react-bootstrap';

function CreateItem({ onAddItem }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      alert('Заполните все поля!');
      return;
    }
    onAddItem({ title: title.trim(), description: description.trim() });
    navigate('/');
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-8 col-lg-6">
        <Card className="shadow-sm">
          <Card.Header><h4 className="mb-0">Добавить объект</h4></Card.Header>
          <Card.Body>
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Название</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Введите название"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Описание</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={4}
                  placeholder="Введите описание"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </Form.Group>
              <div className="d-flex gap-2">
                <Button variant="primary" type="submit">Сохранить</Button>
                <Button variant="outline-secondary" onClick={() => navigate('/')}>Отмена</Button>
              </div>
            </Form>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
}

export default CreateItem;