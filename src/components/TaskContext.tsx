import React, { createContext, useContext, useMemo, useState } from "react";
import type { Task, TaskDraft, Id } from "./types";

type TaskContextShape = {
    tasks: Task[];
    lists: string[];
    addList: (name: string) => void;
    removeList: (name:string) => void;


    create: (draft: TaskDraft) => Task;
    update: (id: Id, patch: Partial<Task>) => Task | undefined;
    remove: (id: Id) => void;
    toggle: (id: Id) => void;
}   

const TaskContext = createContext<TaskContextShape | null>(null);

const now= () => new Date().toISOString();
const uid = () => Date.now().toString(); //unique id

export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [tasks, setTasks] = useState<Task[]>([]); // Task stored here
    const [lists, setLists] = useState<string[]>([]);

    const addList = (name: string) => {
    const clean = (name || "").trim();
    if (!clean) return;
    setLists(prev => (prev.includes(clean) ? prev : [...prev, clean]));
    };

    const removeList = (name: string) => {
        setLists(prev => prev.filter(n => n !== name));
        setTasks(prev =>
            prev.map(t => (t.list === name ? { ...t, list: undefined, updatedAt: now() } : t))
        );
    };

    //create a new task
    const create = (d: TaskDraft): Task => {
        const listName = d.list?.trim() || undefined;
        if (listName) addList(listName);
        const t: Task = {
            id: uid(),
            title: d.title.trim(),
            description: d.description?.trim() || undefined,
            list: listName,
            completed: !!d.completed,
            createdAt: now(),
            updatedAt: now(),
        };
        setTasks(prev => [t, ...prev]); // new task added to the front
        return t;
    };
    
    //update a task

    const update = (id: Id, patch: Partial<Task>): Task | undefined => {
        let updated: Task | undefined;
        setTasks(prev =>
            prev.map(t => {
                if (t.id !== id) return t;
                const next = { ...t, ...patch, updatedAt: now() };
                if (patch.list && typeof patch.list === 'string' && patch.list.trim()) addList(patch.list.trim());
                updated = next;
                return next;
            })
        );
        return updated;
    };

    //delete a task
    const remove = (id: Id) => {
        setTasks(prev => prev.filter(t => t.id !==id));
    };

    //toggle task completed state
    const toggle = (id: Id) => {
        setTasks(prev =>
            prev.map(t =>
                t.id === id ? {...t, completed: !t.completed, updatedAt: now() } : t
            )
        );
    };

    const value = useMemo(
        () => ({ tasks, lists, create, update, remove, toggle, addList, removeList }),
        [tasks, lists]
    );
    return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};

export const useTasks = (): TaskContextShape => {
    const ctx = useContext(TaskContext);
    if (!ctx) throw new Error("useTasks must be used within TaskProvider");
    return ctx;
};