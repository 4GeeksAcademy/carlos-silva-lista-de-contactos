import React, { useContext } from "react";
import { Link } from 'react-router-dom';
import { Context } from '../store/appContext';

const CardContact = ({ contact }) => {
    const { actions } = useContext(Context);

    return (
        <li className="list-group-item d-flex justify-content-center">
            <div className="d-flex align-items-center w-75">
                <div className="col-md-3 d-flex justify-content-center">
                    <img className="rounded-circle" src="https://picsum.photos" alt="Contact" />
                </div>
                <div className="col-md-6">
                    <h5 className="card-title mb-1">{contact.name}</h5>
                    <p className="card-text mb-1 text-secondary">{contact.address}</p>
                    <p className="card-text mb-1 text-secondary">{contact.phone}</p>
                    <p className="card-text mb-1 text-secondary">{contact.email}</p>
                </div>
                <div className="col-md-3 d-flex justify-content-end align-items-start">
                    <Link to={"/editContact/" + contact.id} className="btn btn-link p-0 me-3 text-dark">
                        <i className="fa fa-pencil fa-lg"></i>
                    </Link>
                    <button type="button" className="btn btn-link p-0 text-danger" data-bs-toggle="modal" data-bs-target={"#delete-" + contact.id}>
                        <i className="fa fa-trash fa-lg"></i>
                    </button>
                </div>
            </div>

            {/* Modal */}
            <div className="modal fade" id={"delete-" + contact.id} tabIndex="-1">
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header"><h5 className="modal-title">¿Seguro?</h5></div>
                        <div className="modal-footer">
                            <button className="btn btn-primary" data-bs-dismiss="modal">No</button>
                            <button className="btn btn-secondary" data-bs-dismiss="modal" onClick={() => actions.deleteContact(contact.id)}>Sí, eliminar</button>
                        </div>
                    </div>
                </div>
            </div>
        </li>
    );
};
export default CardContact;