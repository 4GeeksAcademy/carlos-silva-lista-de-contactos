import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import { RouterProvider } from "react-router-dom";
import { router } from "./routes";
import injectContext from "./store/appContext"; // Importamos el inyector

const Main = () => {
    return (
        <React.StrictMode>  
            <RouterProvider router={router} />
        </React.StrictMode>
    );
}


const MainWithContext = injectContext(Main);

ReactDOM.createRoot(document.getElementById('root')).render(<MainWithContext />)