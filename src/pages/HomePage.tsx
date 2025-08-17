import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <Container className="mt-5 text-center">
      <h1>Welcome to Task List</h1>
      <p className="lead">Organize your tasks with ease.</p>
      <Link to="/tasks" className="btn btn-primary">Go to Dashboard</Link>
    </Container>
  );
}
