import React, { useContext } from "react";
import { Context } from "../store/appContext";
import CardContact from "../components/ContactCard";
import { Link } from "react-router-dom";

export const Home = () => {
    const { store } = useContext(Context);

    return (
        <div className="container mt-5">
            <div className="d-flex justify-content-end mb-4">
                <Link to="/add" className="btn btn-success">Agregar Contacto</Link>
            </div>
            <ul className="list-group">
                {store.listContacts && store.listContacts.map((contact) => (
                    <CardContact key={contact.id} contact={contact} />
                ))}
            </ul>
        </div>
    );
};