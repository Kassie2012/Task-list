import React, { useMemo } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useTasks } from "../components/TaskContext";
import { Button, Card, Stack, Badge } from "react-bootstrap";
import type { Task } from "../components/types";

const TaskDetailsPage: React.FC = () => {
    const { id = "" } = useParams();
  const { tasks, toggle } = useTasks();
    const navigate = useNavigate();

  const task = useMemo(() => tasks.find((t: Task) => t.id === id), [tasks, id]);

    if(!task) {
        return (
            <Card className="shadow-sm">
                <Card.Body>
                    Task not found. {" "}
                    <Button variant="link" onClick={() => navigate(-1)}>Go Back</Button>
                </Card.Body>
            </Card>
        );
    }

    return (
        <Card className="shadow-sm">
      <Card.Header className="d-flex justify-content-between align-items-center">
        <span className="fw-semibold">Task Details</span>
        <Stack direction="horizontal" gap={2}>
          {task.list && <Badge bg="secondary">{task.list}</Badge>}
          <Badge bg={task.completed ? "success" : "warning"}>
            {task.completed ? "Completed" : "Open"}
          </Badge>
        </Stack>
      </Card.Header>
      <Card.Body>
        <h5 className={task.completed ? "text-decoration-line-through text-muted" : ""}>
          {task.title}
        </h5>
        {task.description && <p className="mb-4">{task.description}</p>}
        <Stack direction="horizontal" gap={2}>
          <Button as={Link} to={`/tasks/${task.id}/edit`} variant="primary">Edit</Button>
          <Button variant="outline-secondary" onClick={() => toggle(task.id)}>
            {task.completed ? "Mark as Open" : "Mark Complete"}
          </Button>
          <Button variant="link" onClick={() => navigate(-1)}>Back</Button>
        </Stack>
      </Card.Body>
    </Card>
  );
}

export default TaskDetailsPage;