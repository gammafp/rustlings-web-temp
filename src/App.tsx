import { createBrowserRouter, RouterProvider } from 'react-router';
import { Home } from './pages/Home';
import { Editor } from './pages/Editor';
import './App.css';

export const App = () => {

    const routes = createBrowserRouter([
        {
            index: true,
            element: <Home />
        },
        {
            path: '/editor',
            element: <Editor />
        }
    ])

    return <RouterProvider router={routes} />

}