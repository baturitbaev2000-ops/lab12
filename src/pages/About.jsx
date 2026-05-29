import React from 'react';
import { Card, ListGroup, Badge } from 'react-bootstrap';

function About() {
  return (
    <div className="row justify-content-center">
      <div className="col-md-8 col-lg-6">
        <Card className="shadow-sm">
          <Card.Header className="bg-primary text-white">
            <h4 className="mb-0">О проекте</h4>
          </Card.Header>
          <Card.Body>
            <Card.Title>Лабораторная работа №12</Card.Title>
            <Card.Text className="text-muted">
              Клиентская маршрутизация в React с использованием React Router и Bootstrap
            </Card.Text>
          </Card.Body>
          <ListGroup variant="flush">
            <ListGroup.Item><strong>Разработчик:</strong> Айтбаев Батуржан Шухратович
            </ListGroup.Item>  
            <ListGroup.Item><strong>Группа:</strong> ПИ-201</ListGroup.Item>
            <ListGroup.Item>
              <strong>Технологии:</strong>{' '}
              <Badge bg="primary" className="me-1">React 18</Badge>
              <Badge bg="success" className="me-1">React Router v6</Badge>
              <Badge bg="info">React Bootstrap</Badge>
            </ListGroup.Item>
          </ListGroup>
        </Card>
      </div>
    </div>
  );
}

export default About;