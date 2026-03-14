import { createContext, useEffect, useState, type PropsWithChildren } from "react";
import { users, type User } from "../data/user-mock.data";

// Maneras de recibir los childrens
// 1.
// interface UserContextProps {
//     children: React.ReactNode;
// }
// export const UserContextProvider = ({ children }: UserContextProps)

// 2
// export const UserContextProvider = ({ children }: PropsWithChildren)

// 3
// export const UserContextProvider: FC<PropsWithChildren> = ({children})

// Logica para leer
type AuthStatus = 'checking' | 'authenticated' | 'not-authenticated';

interface UserContextProps {
    // state
    authStatus: AuthStatus;
    user: User | null;
    isAuthenticated: boolean;

    // Method
    login: (userId: number) => boolean;
    logout: () => void;
}

export const UserContext = createContext({} as UserContextProps);


export const UserContextProvider = ({ children }: PropsWithChildren) => {

    const [authStatus, setAuthStatus] = useState<AuthStatus>('checking');
    const [user, setUser] = useState<User | null>(null);

    const handleLogin = (userId: number) => {
        const user = users.find((user) => user.id === userId);
        if (!user) {
            console.log(`User not found ${userId}`);
            setUser(null);
            setAuthStatus('not-authenticated');
            return false;
        }
        setUser(user);
        setAuthStatus('authenticated');
        localStorage.setItem('userId', userId.toString());
        return true;
    }

    const handleLogout = () => {
        console.log("Logout");
        setAuthStatus('not-authenticated');
        setUser(null);
        localStorage.removeItem('userId'); // Borrar el id o destruir la session

    }

    useEffect(() => {
        const storedUserId = localStorage.getItem('userId');
        if (storedUserId) {
            handleLogin(+storedUserId);
            return;
        }

        handleLogout();
    }, [])

    // En los context provider solo es para las acciones o lógicas de negocios. No es recomendable tener estructura HTML
    return (
        <UserContext value={{
            authStatus: authStatus,
            isAuthenticated: authStatus === 'authenticated',
            user: user,
            login: handleLogin,
            logout: handleLogout
        }}>
            {children}
        </UserContext>
    )
}

// El provider es para alojar funciones o estados

// Un HOC (Higher-Order Component o Componente de Orden Superior) 
// en React es una función avanzada que toma un componente como entrada y
// devuelve un nuevo componente enriquecido con funcionalidades adicionales.

// Ya no se usa esa nomenclatura de .Provider, pero es comun encontrarlo
//   <UserContext.Provider value={{
//             authStatus: authStatus,
//             user: user,
//             login: handleLogin,
//             logout: handleLogout
//         }}>
//             {children}
//         </UserContext.Provider>