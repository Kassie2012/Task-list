export type Id = string;

export interface Task {
    id: Id;
    title: string;
    description?: string;
    list?: string,
    completed: boolean;
    createdAt: string;
    updatedAt: string;
}

export type TaskDraft = {
    title: string;
    description?: string;
    list?: string;
    completed: boolean;
};

export interface AuthUser {
    name?: string;
    email?: string;
    picture?: string;
    sub: string;
}