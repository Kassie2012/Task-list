import React from "react";
import { Card, ListGroup, Badge, Button } from "react-bootstrap";
import type { Task } from "../components/types";

type ListColumnProps = {
    lists: string[];
    activeList: string;
    tasks: Task[];
    setActiveList: (name: string) => void;
    removeList: (name: string) => void;
};

const ListColumn: React.FC<ListColumnProps> = ({ lists, activeList, tasks, setActiveList, removeList }) => {
    return (
        <Card className="shadow-sm">
            <Card.Header className="fw-semibold">Lists</Card.Header>

            <ListGroup variant="flush">
                <ListGroup.Item
                    action
                    active={activeList === "all"}
                    onClick={() => setActiveList("all")}
                    className="d-flex justify-content-between align-items-center"
                    >
                        <span>ALL</span>
                        <Badge bg="secondary">{tasks.length}</Badge>
                    </ListGroup.Item>


                {/* User-created lists */}

                {lists.map((name: string) => (
                <ListGroup.Item
                    key={name}
                    action
                    active={activeList === name}
                    onClick={() => setActiveList(name)}
                    className="d-flex justify-content-between align-items-center"
                >
                    <span className="text-truncate">{name}</span>
                    <Badge bg="secondary">{tasks.filter((t: { list?: string }) => t.list === name).length}</Badge>

                    {/*Delete button*/}

                    <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={(e) => {
                            e.stopPropagation();
                            removeList(name);
                        }}
                        >
                            ❌
                        </Button>
                </ListGroup.Item>
                ))}

                {/* if empty */}

                {lists.length === 0 && (
                <ListGroup.Item className="text-muted">You currently have no list</ListGroup.Item>
                )}
            </ListGroup>
        </Card>
    );
};

export default ListColumn;