const getState = ({ getStore, getActions, setStore }) => {
    return {
        store: {
            listContacts: [] 
        },
        actions: {
           
            createUser: () => {
                fetch("https://playground.4geeks.com/contact/agendas/4geeks-user", {
                    method: "POST",
                })
                .then((response) => response.json())
                .then((data) => console.log("Agenda creada:", data))
                .catch((error) => console.log(error));
            },

           
            getInfoContacts: () => {
                fetch("https://playground.4geeks.com/contact/agendas/4geeks-user/contacts", {
                    method: "GET"
                })
                .then((response) => {
                    if (response.status === 404) {
                        getActions().createUser(); 
                    }
                    if (response.ok) {
                        return response.json();
                    }
                })
                .then((data) => {
                    if (data) {
                        setStore({ listContacts: data.contacts });
                    }
                })
                .catch((error) => console.log(error));
            },

         
            createContact: (payload) => {
                return fetch("https://playground.4geeks.com/contact/agendas/4geeks-user/contacts", {
                    method: "POST",
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload),
                })
                .then((response) => response.json())
                .then((data) => {
                  
                    getActions().getInfoContacts();
                })
                .catch((error) => console.log(error));
            },

          
            deleteContact: (id) => {
                fetch(`https://playground.4geeks.com/contact/agendas/4geeks-user/contacts/${id}`, {
                    method: "DELETE",
                })
                .then((response) => {
                    if (response.ok) {
                        const store = getStore();
                        const updatedContacts = store.listContacts.filter(contact => contact.id !== id);
                        setStore({ listContacts: updatedContacts });
                    }
                })
                .catch((error) => console.log(error));
            },

            editContact: (id, contact) => {
                return fetch(`https://playground.4geeks.com/contact/agendas/4geeks-user/contacts/${id}`, {
                    method: "PUT",
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(contact)
                })
                .then((response) => {
                    if (response.ok) return response.json();
                })
                .then((data) => {
                    if (data) {
                        getActions().getInfoContacts();
                    }
                })
                .catch((error) => console.log(error));
            }
        }
    };
};

export default getState;