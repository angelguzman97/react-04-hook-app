import * as z from "zod";

interface Todo {
    id: number;
    text: string;
    completed: boolean;
}

// Estados
interface TasksState {
    todos: Todo[];
    length: number;
    completed: number;
    pending: number;
}

// Acciones
export type TasksAction =
    | { type: 'ADD_TODO'; payload: string }
    | { type: 'TOGGLE_TODO'; payload: number }
    | { type: 'DELETE_TODO'; payload: number };

const TodoSchema = z.object({
    id: z.number(),
    text: z.string(),
    completed: z.boolean()

});

const TasksStateSchema = z.object({
    todos: z.array(TodoSchema), // Especificar el tipo de arreglo
    length: z.number(),
    completed: z.number(),
    pending: z.number()
})

// Estado inicial
export const getTasksInitialState = (): TasksState => {
    const localStorageState = localStorage.getItem('tasks-state'); // Se le coloca la llave que viene del setItem
    if (!localStorageState) {
        return {
            todos: [],
            length: 0,
            completed: 0,
            pending: 0
        }
    }

    // Validar mediante zod
    // const result = TasksStateSchema.safeParse(localStorageState); // Da error porque se esperaba un objeto y se está recibiendo un string
    const result = TasksStateSchema.safeParse(JSON.parse(localStorageState)); // Se parsea para que sea un objeto nuevamente

    if (result.error) {
        console.log(result.error);
        return {
            todos: [],
            length: 0,
            completed: 0,
            pending: 0
        }
    }

    // ! Cuidado, porque el objeto puede ser manipulado
    return result.data;
};

export const tasksReducer = (
    state: TasksState,
    action: TasksAction
): TasksState => {

    switch (action.type) {
        case 'ADD_TODO': {
            const newTodo: Todo = {
                id: Date.now(),
                text: action.payload.trim(),
                completed: false
            }

            const lengthTodo = state.todos.length + 1;

            return {
                ...state,
                todos: [...state.todos, newTodo],
                length: lengthTodo,
                pending: state.pending + 1,
            }
        }

        case 'DELETE_TODO': {
            const currentTodo = state.todos.filter((todo) => todo.id !== action.payload);

            return {
                ...state,
                todos: currentTodo,
                length: currentTodo.length,
                completed: currentTodo.filter((todo) => todo.completed).length,
                pending: currentTodo.filter((todo) => !todo.completed).length,
            }
        };

        case 'TOGGLE_TODO': {
            const updatedTodos = state.todos.map(todo => {
                if (todo.id == action.payload) {
                    return { ...todo, completed: !todo.completed };
                }
                return todo;
            });

            return {
                ...state,
                todos: updatedTodos,
                completed: updatedTodos.filter((todo) => todo.completed).length,
                pending: updatedTodos.filter((todo) => !todo.completed).length,
            };
        }

        default:
            return state;
    }
}

// Siempre regresar el nuevo estado de cada acción.
// En caso de que en una acción no se deseé regresar algo, se retorna el estado actual.

// No mutar un state con push();