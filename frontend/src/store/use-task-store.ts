"use client";

import { create } from "zustand";
import { api } from "@/lib/api-client";
import { type Task, type TaskFormValues, type TaskStatus } from "@/types/task";

type TaskState = {
  hasHydrated: boolean;
  isLoading: boolean;
  tasks: Task[];
  fetchTasks: () => Promise<void>;
  createTask: (payload: TaskFormValues) => Promise<Task>;
  updateTask: (taskId: string, payload: TaskFormValues) => Promise<Task>;
  deleteTask: (taskId: string) => Promise<void>;
  updateTaskStatus: (taskId: string, status: TaskStatus) => Promise<Task>;
  reset: () => void;
};

export const useTaskStore = create<TaskState>()((set, get) => ({
  hasHydrated: false,
  isLoading: false,
  tasks: [],
  fetchTasks: async () => {
    set({ isLoading: true });

    try {
      const response = await api.get<Task[]>("/api/tasks/");
      set({
        tasks: response.data,
        hasHydrated: true,
        isLoading: false,
      });
    } catch (error) {
      set({
        hasHydrated: true,
        isLoading: false,
      });
      throw error;
    }
  },
  createTask: async (payload) => {
    const response = await api.post<Task>("/api/tasks/", payload);
    const nextTask = response.data;

    set((state) => ({
      tasks: [nextTask, ...state.tasks],
      hasHydrated: true,
    }));

    return nextTask;
  },
  updateTask: async (taskId, payload) => {
    const response = await api.patch<Task>(`/api/tasks/${taskId}/`, payload);
    const updatedTask = response.data;

    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === taskId ? updatedTask : task,
      ),
    }));

    return updatedTask;
  },
  deleteTask: async (taskId) => {
    await api.delete(`/api/tasks/${taskId}/`);

    set((state) => ({
      tasks: state.tasks.filter((task) => task.id !== taskId),
    }));
  },
  updateTaskStatus: async (taskId, status) => {
    const currentTask = get().tasks.find((task) => task.id === taskId);

    if (!currentTask) {
      throw new Error("Task not found.");
    }

    const response = await api.patch<Task>(`/api/tasks/${taskId}/`, {
      status,
    });
    const updatedTask = response.data;

    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === taskId ? updatedTask : task,
      ),
    }));

    return updatedTask;
  },
  reset: () =>
    set({
      hasHydrated: false,
      isLoading: false,
      tasks: [],
    }),
}));
