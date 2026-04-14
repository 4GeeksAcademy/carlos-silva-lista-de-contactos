import React, { useState, useEffect, useContext } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Context } from "../store/appContext";

export const AddContact = () => {
    const { store, actions } = useContext(Context);
    const navigate = useNavigate();
    const { id } = useParams(); 

    const [contact, setContact] = useState({
        name: "", email: "", phone: "", address: ""
    });

   
    useEffect(() => {
        if (id && store.listContacts.length > 0) {
            const contactToEdit = store.listContacts.find(c => c.id == id);
            if (contactToEdit) setContact(contactToEdit);
        }
    }, [id, store.listContacts]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (id) {
            actions.editContact(id, contact); 
        } else {
            actions.createContact(contact); 
        }
        navigate("/");
    };

    return (
        <div className="container mt-5">
            <h1 className="text-center">{id ? "Update Contact" : "Nuevo Contacto"}</h1>
            <form onSubmit={handleSubmit} className="col-md-8 mx-auto shadow p-4 mt-3 bg-light rounded">
                <div className="mb-3">
                    <label className="form-label font-weight-bold">Nombre</label>
                    <input className="form-control" placeholder="Full Name" value={contact.name} onChange={e => setContact({...contact, name: e.target.value})} required />
                </div>
                <div className="mb-3">
                    <label className="form-label font-weight-bold">Email</label>
                    <input className="form-control" placeholder="Enter email" value={contact.email} onChange={e => setContact({...contact, email: e.target.value})} required />
                </div>
                <div className="mb-3">
                    <label className="form-label font-weight-bold">Telefono</label>
                    <input className="form-control" placeholder="Enter phone" value={contact.phone} onChange={e => setContact({...contact, phone: e.target.value})} required />
                </div>
                <div className="mb-3">
                    <label className="form-label font-weight-bold">Dirección</label>
                    <input className="form-control" placeholder="Enter address" value={contact.address} onChange={e => setContact({...contact, address: e.target.value})} required />
                </div>
                <button className="btn btn-primary w-100 py-2">Guardar</button>
                <Link to="/" className="d-block mt-3 text-center text-muted">volver a contactos</Link>
            </form>
        </div>
    );
};