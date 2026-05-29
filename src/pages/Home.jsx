import React from 'react';
import { Row, Col, Card, Alert } from 'react-bootstrap';

function Home({ items }) {
  if (items.length === 0) {
    return (
      <Alert variant="info" className="text-center mt-4">
        <Alert.Heading>Список пуст</Alert.Heading>
        <p>Перейдите на страницу "Добавить", чтобы создать первый объект.</p>
      </Alert>
    );
  }

  return (
    <div>
      <h2 className="mb-4">Все объекты</h2>
      <Row xs={1} md={2} lg={3} className="g-4">
        {items.map((item) => (
          <Col key={item.id}>
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <Card.Title>{item.title}</Card.Title>
                <Card.Text>{item.description}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default Home;