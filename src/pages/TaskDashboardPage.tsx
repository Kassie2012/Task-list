import React, { useMemo, useState, useEffect } from "react";
import { Button, Card, Col, Form, InputGroup, ListGroup, Row, Stack, Badge } from "react-bootstrap";
import { Link, useLocation } from "react-router-dom";
import { useTasks } from "../components/TaskContext";
import ListColumn from "../components/ListColumn";
import type { Task } from "../components/types";


const TaskDashboardPage: React.FC = () => {
    const { tasks, lists, create, remove, toggle, update, addList, removeList } = useTasks();
    const [activeList, setActiveList] = useState<string | "all">("all");
    const [title, setTitle] = useState("");
    // ...existing code...
    const [newList, setNewList] = useState("");
    
    const location = useLocation();

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const q = params.get("list");
        if (q && lists.includes(q)) setActiveList(q);
    }, [location.search, lists])

    const filtered = useMemo(
        () => (activeList === "all" ? tasks : tasks.filter((t: Task) => (t.list ?? "") === activeList)),
        [tasks, activeList]
    );

    const addQuick = () => {
        if (!title.trim()) return;

        const fallback = activeList !== "all" ? activeList : undefined;
        const target = (newList || "").trim() || fallback;
        
        if (target && !lists.includes(target)) {
            addList(target);
        }

     create({ title: title.trim(), list: target || undefined, completed: false });

        if (target) setActiveList(target);
        setTitle("");
        setNewList("");
    };

    return (
        <Row className="g-3">
            {/*Sidebar for list*/}
            <Col md={4} lg={3}>
                <ListColumn
                    lists={lists}
                    activeList={activeList}
                    tasks={tasks}
                    setActiveList={setActiveList}
                    removeList={removeList}
                />
            </Col>

            {/*Main panel*/}
            <Col md={8} lg={9}>
              <Card className="shadow-sm">
                <Card.Header className="fw-semibold d-flex justify-content-between">
                    <span>{activeList === "all" ? "All Tasks" : activeList}</span>
                    <Badge bg="secondary">{filtered.length}</Badge>
                    {/* @ts-ignore */}
                    <Button as={Link} to="/tasks/new" size="sm" variant="outline-primary">
                    + New (page)</Button>
                </Card.Header>

                {/*Add Task*/}
                <Card.Body> 
                    <InputGroup className="mb-3">
                        <Form.Control
                            placeholder={`Add a Task${activeList !== "all" ? ` to ${activeList}` : ""}`}
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />

                        {/*Drop down*/}
                        <Form.Select
                            value={newList}
                            onChange={(e) => {
                                const v = e.target.value;
                                if (v === "_new") {
                                    const name = prompt("Enter New List Name:");
                                    if (name && !lists.includes(name.trim())) {
                                        const clean = name.trim();
                                        addList(clean);
                                        setNewList(clean);
                                        setActiveList(clean);
                                    } else {
                                        setNewList("");
                                    }
                                } else {
                                    setNewList(v);
                                }
                            }}
                            style={{ maxWidth: 170 }}
                        >
                                <option value="">No list</option>
                                {lists.map((l) => (
                                    <option key={l} value={l}>{l}</option>
                                ))}
                                <option value="_new">➕ New List</option>
                            </Form.Select>
                            
                        <Button 
                        type="button" 
                        onClick= {addQuick}
                        disabled={!title.trim()}
                        >
                        Add
                        </Button>
                    </InputGroup>
                

                    {/*Task*/}

                    <ListGroup>
                        {filtered.length === 0 && <ListGroup.Item className="text-muted">No task yet.</ListGroup.Item>}
                        {filtered.map((t: Task) => (
                            <ListGroup.Item key={t.id} className="d-flex align-items-center justify-content-between">
                                <Stack direction="horizontal" gap={3}>
                                    <Form.Check
                                        type="checkbox"
                                        checked={t.completed}
                                        onChange={() => toggle(t.id)}
                                        aria-label="toggle complete"
                                    />
                                    <div>
                                        <Link
                                            to={`/tasks/${t.id}`}
                                            className={`fw-semibold ${t.completed ? "text-decoration-line-through text-muted" : ""}`}
                                        >
                                            {t.title}
                                        </Link>
                                        {t.list && <div className="small text-muted">List: {t.list}</div>}
                                    </div>

                                    <Form.Select
                                        size="sm"
                                        value={t.list ?? ""}
                                        onChange={(e) => {
                                            const v = e.target.value.trim();
                                            update(t.id, { list: v || undefined });
                                        }}
                                        style={{ maxWidth: 170 }}
                                        aria-label="Move task to list"
                                        >
                                        <option value="">No list</option>
                                        {lists.map((l) => (
                                            <option key={l} value={l}>{l}</option>
                                        ))}
                                    </Form.Select>
                                </Stack>

                                <Button
                                    as={Link as any}
                                    to={`/tasks/${t.id}/edit`}
                                    size="sm"
                                    variant="link"
                                    className="text-decoration-none me-2"
                                >
                                    ✏️
                                </Button>
                                <Button
                                    size="sm"
                                    variant="link"
                                    className="text-danger text-decoration-none"
                                    onClick={() => remove(t.id)}
                                >
                                    ❌
                                </Button>
                            </ListGroup.Item>
                        ))}

                    </ListGroup>
                </Card.Body>
              </Card>
            </Col>
        </Row>
    );
};

export default TaskDashboardPage;
