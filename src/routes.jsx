import {
    createBrowserRouter,
    createRoutesFromElements,
    Route,
} from "react-router-dom";
import { Layout } from "./pages/Layout";
import { Home } from "./pages/Home";
import { AddContact } from "./pages/AddContact";

export const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<Layout />} errorElement={<h1>Not found!</h1>} >
        {/* Solo UNA vez la ruta de Home */}
        <Route index element={<Home />} /> 
        
        {/* Ruta para agregar */}
        <Route path="add" element={<AddContact />} />
        
        {/* Ruta para editar */}
        <Route path="editContact/:id" element={<AddContact />} />
      
      </Route>
    )
);