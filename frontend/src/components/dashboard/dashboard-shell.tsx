"use client";

import { useDeferredValue, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { AppLoader } from "@/components/common/app-loader";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { DeleteTaskDialog } from "@/components/dashboard/delete-task-dialog";
import { EmptyState } from "@/components/dashboard/empty-state";
import { PaginationControls } from "@/components/dashboard/pagination-controls";
import { TaskCardList } from "@/components/dashboard/task-card-list";
import { TaskFilters } from "@/components/dashboard/task-filters";
import { TaskFormDialog } from "@/components/dashboard/task-form-dialog";
import { TaskStats } from "@/components/dashboard/task-stats";
import { TaskTable } from "@/components/dashboard/task-table";
import { logoutSession } from "@/lib/auth-client";
import { getApiErrorMessage } from "@/lib/api-errors";
import { TASKS_PAGE_SIZE } from "@/lib/constants";
import { filterAndSortTasks, getTaskMetrics, taskStatusLabels } from "@/lib/tasks";
import { type TaskSchemaValues } from "@/lib/validations/task";
import { useSessionStore } from "@/store/use-session-store";
import { useTaskStore } from "@/store/use-task-store";
import { type SortDirection, type StatusFilter, type Task, type TaskStatus } from "@/types/task";

export function DashboardShell() {
  const router = useRouter();
  const user = useSessionStore((state) => state.user);
  const sessionHydrated = useSessionStore((state) => state.hasHydrated);
  const tasksHydrated = useTaskStore((state) => state.hasHydrated);
  const tasksLoading = useTaskStore((state) => state.isLoading);
  const tasks = useTaskStore((state) => state.tasks);
  const fetchTasks = useTaskStore((state) => state.fetchTasks);
  const createTask = useTaskStore((state) => state.createTask);
  const updateTask = useTaskStore((state) => state.updateTask);
  const deleteTask = useTaskStore((state) => state.deleteTask);
  const updateTaskStatus = useTaskStore((state) => state.updateTaskStatus);
  const resetTasks = useTaskStore((state) => state.reset);

  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);

  useEffect(() => {
    if (!sessionHydrated || !user || tasksHydrated || tasksLoading) {
      return;
    }

    void fetchTasks().catch((error) => {
      toast.error(getApiErrorMessage(error, "Couldn't load your tasks."));
    });
  }, [fetchTasks, sessionHydrated, tasksHydrated, tasksLoading, user]);

  const isHydrated = sessionHydrated && tasksHydrated;
  const filteredTasks = filterAndSortTasks(tasks, {
    query: deferredQuery,
    status: statusFilter,
    sortDirection,
  });
  const totalPages = Math.max(
    1,
    Math.ceil(filteredTasks.length / TASKS_PAGE_SIZE),
  );
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const paginatedTasks = filteredTasks.slice(
    (safeCurrentPage - 1) * TASKS_PAGE_SIZE,
    safeCurrentPage * TASKS_PAGE_SIZE,
  );
  const metrics = getTaskMetrics(tasks);
  const nextTask =
    filterAndSortTasks(tasks, {
      query: "",
      status: "all",
      sortDirection: "asc",
    }).find((task) => task.status !== "completed") ?? null;
  const hasFilters = deferredQuery.trim().length > 0 || statusFilter !== "all";

  const handleDialogOpenChange = (open: boolean) => {
    setDialogOpen(open);

    if (!open) {
      setEditingTask(null);
    }
  };

  const handleTaskSubmit = async (values: TaskSchemaValues) => {
    try {
      if (editingTask) {
        await updateTask(editingTask.id, values);
        toast.success("Task updated successfully.");
      } else {
        await createTask(values);
        setCurrentPage(1);
        toast.success("Task created successfully.");
      }

      handleDialogOpenChange(false);
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Couldn't save the task."));
    }
  };

  const handleTaskDelete = async () => {
    if (!taskToDelete) {
      return;
    }

    try {
      await deleteTask(taskToDelete.id);
      toast.success("Task deleted.");
      setTaskToDelete(null);
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Couldn't delete the task."));
    }
  };

  const handleStatusChange = async (taskId: string, status: TaskStatus) => {
    try {
      await updateTaskStatus(taskId, status);
      toast.success(`Task moved to ${taskStatusLabels[status]}.`);
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Couldn't update the task status."));
    }
  };

  const handleLogout = async () => {
    try {
      await logoutSession();
      resetTasks();
      toast.success("Logged out.");
      router.replace("/login");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Couldn't log you out cleanly."));
    }
  };

  if (!isHydrated || !user) {
    return (
      <AppLoader
        title="Syncing your board"
        description="Loading your account session and tasks from the backend."
      />
    );
  }

  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-5">
        <DashboardHeader
          name={user.name}
          email={user.email}
          onLogout={handleLogout}
        />

        <TaskStats metrics={metrics} nextTask={nextTask} />

        <TaskFilters
          query={query}
          statusFilter={statusFilter}
          sortDirection={sortDirection}
          totalCount={tasks.length}
          visibleCount={filteredTasks.length}
          onQueryChange={(value) => {
            setQuery(value);
            setCurrentPage(1);
          }}
          onStatusFilterChange={(value) => {
            setStatusFilter(value);
            setCurrentPage(1);
          }}
          onSortDirectionChange={(value) => {
            setSortDirection(value);
            setCurrentPage(1);
          }}
          onCreateTask={() => {
            setEditingTask(null);
            setDialogOpen(true);
          }}
        />

        {filteredTasks.length === 0 ? (
          <EmptyState
            hasFilters={hasFilters}
            onCreateTask={() => {
              setEditingTask(null);
              setDialogOpen(true);
            }}
          />
        ) : (
          <>
            <div className="hidden lg:block">
              <TaskTable
                tasks={paginatedTasks}
                onEdit={(task) => {
                  setEditingTask(task);
                  setDialogOpen(true);
                }}
                onDelete={setTaskToDelete}
                onStatusChange={handleStatusChange}
              />
            </div>

            <div className="lg:hidden">
              <TaskCardList
                tasks={paginatedTasks}
                onEdit={(task) => {
                  setEditingTask(task);
                  setDialogOpen(true);
                }}
                onDelete={setTaskToDelete}
                onStatusChange={handleStatusChange}
              />
            </div>

            <PaginationControls
              currentPage={safeCurrentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </>
        )}
      </div>

      <TaskFormDialog
        open={dialogOpen}
        onOpenChange={handleDialogOpenChange}
        onSubmit={handleTaskSubmit}
        task={editingTask}
      />

      <DeleteTaskDialog
        task={taskToDelete}
        open={Boolean(taskToDelete)}
        onOpenChange={(open) => {
          if (!open) {
            setTaskToDelete(null);
          }
        }}
        onConfirm={handleTaskDelete}
      />
    </main>
  );
}
