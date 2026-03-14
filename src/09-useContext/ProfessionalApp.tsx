
import { UserContextProvider } from './context/UserContext'
import { appRouter } from './router/app.router'
import { RouterProvider } from 'react-router'

export const ProfessionalApp = () => {
    return (
        <UserContextProvider>
            <div className='bg-gradient'>
                <RouterProvider router={appRouter} />
            </div>
        </UserContextProvider>
    )
}
