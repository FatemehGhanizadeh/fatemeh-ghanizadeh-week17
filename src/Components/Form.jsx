import React, { useContext, useEffect, useReducer } from "react";
import { v4 as uuidv4 } from "uuid";
import styles from "./Form.module.css";
import inputs from "../Constants/inputs";
import { ContactContext } from "../Context/ContactProvider";
import { formReducer, initialState } from "../Reducers/formReducer";

function Form() {
  const [formState, formDispatch] = useReducer(formReducer, initialState);
  const { contact, message, isFormValid } = formState;
  const { state, dispatch } = useContext(ContactContext);
  const { isEdit, editId, contacts } = state;

 useEffect(() => {
  const fetchContacts = async () => {
    try {
      const res = await fetch("http://localhost:3001/contacts");
      const data = await res.json();
      dispatch({ type: "SET_CONTACTS", payload: data });
    } catch (error) {
      console.error("Error fetching contacts:", error);
    }
  };

  fetchContacts();
}, []);


  const changeHandler = (event) => {
    const { name, value } = event.target;
    formDispatch({ type: "CHANGE_INPUT", payload: { name, value } });
  };

  const closeFormHandler = () => {
    formDispatch({ type: "RESET_FORM" });
    dispatch({ type: "TOGGLE_FORM", payload: false });
    dispatch({type:"SET_EDIT",payload:null})
  };

const addHandler = async () => {
  const newContact = { ...contact, id: uuidv4() };

  try {
    const res = await fetch("http://localhost:3001/contacts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newContact)
    });

    if (res.ok) {
      dispatch({ type: "ADD", payload: newContact });
      dispatch({ type: "SET_ALERT", payload: "Contact added successfully" });
      setTimeout(() => dispatch({ type: "SET_ALERT", payload: "" }), 3000);
      closeFormHandler();
    } else {
      console.error("Failed to add contact. Status:", res.status);
    }

  } catch (error) {
    console.error("Failed to add contact:", error);
  }
};

const editHandler = async () => {
  try {
    const res = await fetch(`http://localhost:3001/contacts/${editId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(contact)
    });

    if (res.ok) {
      dispatch({
        type: "UPDATE",
        payload: { id: editId, updatedContact: contact },
      });
      dispatch({ type: "SET_ALERT", payload: "Contact updated successfully" });
      setTimeout(() => dispatch({ type: "SET_ALERT", payload: "" }), 3000);
      closeFormHandler();
    } else {
      console.error("Failed to update contact. Status:", res.status);
    }
  } catch (error) {
    console.error("Error updating contact:", error);
  }
};

  return (
    <div
      className={`${styles.formContainer} ${
        state.isFormOpen ? styles.open : styles.closed
      }`}
      onClick={closeFormHandler}
    >
      <div className={styles.form} onClick={(e) => e.stopPropagation()}>
        {inputs.map((input, index) => (
          <div key={index} className={styles.inputContainer}>
            <input
              name={input.name}
              type={input.type}
              placeholder={input.placeholder}
              value={contact[input.name]}
              onChange={changeHandler}
            />
            <div className={styles.messageContainer}>
              {message[`${input.name}Message`] || ""}
            </div>
          </div>
        ))}
        <button
          disabled={!isFormValid}
          onClick={() =>
            dispatch({
              type: "SET_MODAL",
              payload: {
                onConfirm: isEdit ? editHandler : addHandler,
                isOpen: true,
                message: isEdit
                  ? "Are you sure you want to update this contact?"
                  : "Are you sure you want to add this contact?",
              },
            })
          }
        >{isEdit?"Update Contact":"Add Contact"}</button>
      </div>
    </div>
  );
}

export default Form;
