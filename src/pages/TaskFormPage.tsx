import React, {useMemo, useState } from 'react';
import { useNavigate, useParams } from "react-router-dom";
import { useTasks } from "../components/TaskContext";
import type { TaskDraft } from '../components/types';
import { Button, Card, Form } from "react-bootstrap";

const TaskFormPage: React.FC = () => {
    const { id } = useParams();
    const editing = Boolean(id);
    const { tasks, create, update, lists } = useTasks();
    const navigate = useNavigate();

    const existing = useMemo(
        () => (id ? tasks.find((t: any) => t.id === id) : undefined), 
        [id, tasks]
    );

    if (editing && !existing) {
        return (
            <Card className="shadow-sm">
                <Card.Header className="fw-semibold">Edit Task</Card.Header>
            <Card.Body>
                Task not found. {" "}
                <Button variant="link" onClick={() => navigate(-1)}>
                    Go Back
                </Button>
            </Card.Body>
            </Card>
        );
    }

    const [title, setTitle] = useState(existing?.title ?? "");
    const [description, setDescription] = useState(existing?.description ?? "");
    const [list, setList] = useState(existing?.list ?? "");
    const [error, setError] = useState<string | null>(null);

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        const draft: TaskDraft = { 
            title, 
            description, 
            list, 
            completed: existing?.completed ?? false,
         };

        if (!draft.title.trim()) { 
            setError("Title is required"); 
            return;
         }

        if (editing && existing) {
            update(existing.id, {
                title: draft.title.trim(),
                description: draft.description?.trim() || undefined,
                list: draft.list?.trim() || undefined,
            });
            navigate(`/tasks/${existing.id}`);
        } else {
            const t = create({
                title: draft.title.trim(),
                description: draft.description?.trim() || undefined,
                list: draft.list?.trim() || undefined,
                completed: false,
            });
            
            const nextList = draft.list?.trim();
            navigate(nextList ? `/tasks?list=${encodeURIComponent(nextList)}` : "/tasks");
        }
    };
    return (
        <Card className="shadow-sm">
            <Card.Header className="fw-semibold">
                {editing ? "Edit Task" : "Create Task"}
            </Card.Header>

            <Card.Body>
                <Form onSubmit={submit}>
                    <Form.Group className="mb-3">
                        <Form.Label>Title</Form.Label>
                        <Form.Control 
                        value={title} 
                        onChange={(e) => {setTitle(e.target.value); if (error) setError(null); }} 
                        autoFocus
                        isInvalid={!!error}
                        placeholder="e.g. Buy Milk"
                        />
                        <Form.Control.Feedback type="invalid">{error}</Form.Control.Feedback>
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="task-description">
                        <Form.Label>Description</Form.Label>
                        <Form.Control
                            as="textarea"
                            rows={3}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="add deets..."
                        />
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="task-list">
                        <Form.Label>List (Type a new name or select existing)</Form.Label>
                        <Form.Control 
                            value={list} 
                            onChange={(e) => setList(e.target.value)}
                            list="known-lists"
                            placeholder="e.g. shopping,chores,work"
                        />
                        <datalist id="known-lists">
                            {lists.map((name: string) => (
                                <option key={name} value={name} />
                            ))}
                        </datalist>
                        <Form.Text className="text-muted">
                            Start typing to create a new list.
                        </Form.Text>
                    </Form.Group>

        
                    <div className="d-flex gap-2">
                        <Button type="submit" variant="primary">
                            {editing ? "Save Changes" : "Create Task"}
                        </Button>
                        <Button variant="outline-secondary" onClick={() => navigate(-1)} type="button">
                            Cancel
                        </Button>
                    </div>
                </Form>
            </Card.Body>
        </Card>
    );
};

export default TaskFormPage;
