import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import api from "@/lib/api";
import { Task } from "@/components/modal/interfaces";
import { toast } from "@pheralb/toast";

interface TasksState {
    items: Task[];
    loading: boolean;
    saving: boolean;
    deleting: boolean;
    selectedTask: Task | null;
    error: string | null;
}

const initialState: TasksState = {
    items: [],
    loading: false,
    saving: false,
    deleting: false,
    selectedTask: null,
    error: null,
};

//
// 🔹 THUNKS
//

export const fetchTasks = createAsyncThunk(
    "tasks/fetch",
    async (_, { rejectWithValue }) => {
        try {
            const res = await api.get("/tasks");
            return res.data as Task[];
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (error: any) {
            console.error("Error fetching tasks:", error);
            return rejectWithValue("Error al cargar tareas");
        }
    }
);

export const createTask = createAsyncThunk(
    "tasks/create",
    async (task: Omit<Task, "id">, { rejectWithValue }) => {
        try {
            const res = await api.post("/tasks", task);
            toast.success({ text: "Tarea creada con éxito." });
            return res.data as Task;
        } catch {
            toast.error({ text: "Error al crear la tarea." });
            return rejectWithValue("Error al crear tarea");
        }
    }
);

export const updateTask = createAsyncThunk(
    "tasks/update",
    async (task: Task, { rejectWithValue }) => {
        try {
            const res = await api.put(`/tasks/${task.id}`, {
                title: task.title,
                description: task.description,
                status: task.status,
            });
            toast.success({ text: "Tarea actualizada con éxito." });
            return res.data as Task;
        } catch {
            toast.error({ text: "Error al actualizar la tarea." });
            return rejectWithValue("Error al actualizar tarea");
        }
    }
);

export const deleteTask = createAsyncThunk(
    "tasks/delete",
    async (id: number, { rejectWithValue }) => {
        try {
            await api.delete(`/tasks/${id}`);
            toast.success({ text: "Tarea eliminada con éxito." });
            return id;
        } catch {
            toast.error({ text: "No se pudo eliminar la tarea." });
            return rejectWithValue("Error al eliminar tarea");
        }
    }
);

//
// 🔹 SLICE
//

const tasksSlice = createSlice({
    name: "tasks",
    initialState,
    reducers: {
        selectTask(state, action: PayloadAction<Task | null>) {
            state.selectedTask = action.payload;
        },
        clearError(state) {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            // 📥 FETCH
            .addCase(fetchTasks.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchTasks.fulfilled, (state, action) => {
                state.loading = false;
                state.items = action.payload;
            })
            .addCase(fetchTasks.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })

            // ➕ CREATE
            .addCase(createTask.pending, (state) => {
                state.saving = true;
            })
            .addCase(createTask.fulfilled, (state, action) => {
                state.saving = false;
                state.items.unshift(action.payload);
            })
            .addCase(createTask.rejected, (state, action) => {
                state.saving = false;
                state.error = action.payload as string;
            })

            // ✏️ UPDATE
            .addCase(updateTask.pending, (state) => {
                state.saving = true;
            })
            .addCase(updateTask.fulfilled, (state, action) => {
                state.saving = false;
                state.items = state.items.map((t) =>
                    t.id === action.payload.id ? action.payload : t
                );
            })
            .addCase(updateTask.rejected, (state, action) => {
                state.saving = false;
                state.error = action.payload as string;
            })

            // 🗑 DELETE
            .addCase(deleteTask.pending, (state) => {
                state.deleting = true;
            })
            .addCase(deleteTask.fulfilled, (state, action) => {
                state.deleting = false;
                state.items = state.items.filter(
                    (t) => t.id !== action.payload
                );
            })
            .addCase(deleteTask.rejected, (state, action) => {
                state.deleting = false;
                state.error = action.payload as string;
            });
    },
});

export const { selectTask, clearError } = tasksSlice.actions;
export default tasksSlice.reducer;
