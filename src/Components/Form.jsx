import React, { useContext, useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { v4 as uuidv4 } from "uuid";

import styles from "./Form.module.css";
import inputs from "../Constants/inputs";
import { contactSchema } from "../validation/contactschema";
import { ContactContext } from "../Context/ContactProvider";
import InputField from "./InputField";

function Form() {
  const { state, dispatch } = useContext(ContactContext);
  const { isEdit, editId, contacts, isFormOpen } = state;

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(contactSchema),
  });

  useEffect(() => {
    if (isEdit && editId) {
      const contactToEdit = contacts.find((contact) => contact.id === editId);
      if (contactToEdit) {
        Object.keys(contactToEdit).forEach((key) => {
          if (key !== "id") {
            setValue(key, contactToEdit[key]);
          }
        });
      }
    }
  }, [isEdit, editId, contacts, setValue]);

  const closeFormHandler = () => {
    reset();
    dispatch({ type: "TOGGLE_FORM", payload: false });
    dispatch({ type: "SET_EDIT", payload: null });
  };

  const onSubmit = (data) => {
    if (isEdit) {
      const updatedContacts = contacts.map((c) =>
        c.id === editId ? { ...data, id: editId } : c
      );
      localStorage.setItem("contacts", JSON.stringify(updatedContacts));
      dispatch({
        type: "UPDATE",
        payload: { id: editId, updatedContact: { ...data, id: editId } },
      });
      dispatch({ type: "SET_ALERT", payload: "Contact updated successfully" });
    } else {
      const newContact = { ...data, id: uuidv4() };
      const updatedContacts = [...contacts, newContact];
      localStorage.setItem("contacts", JSON.stringify(updatedContacts));
      dispatch({ type: "ADD", payload: newContact });
      dispatch({ type: "SET_ALERT", payload: "Contact added successfully" });
    }

    setTimeout(() => dispatch({ type: "SET_ALERT", payload: "" }), 3000);
    closeFormHandler();
  };

  return (
    <div
      className={`${styles.formContainer} ${
        isFormOpen ? styles.open : styles.closed
      }`}
      onClick={closeFormHandler}
    >
      <div className={styles.form} onClick={(e) => e.stopPropagation()}>
        <form onSubmit={handleSubmit(onSubmit)}>
          {inputs.map((input, index) => (
            <InputField
              key={index}
              name={input.name}
              type={input.type}
              placeholder={input.placeholder}
              {...register(input.name)}
              error={errors[input.name]?.message}
            />
          ))}
          <button type="submit">
            {isEdit ? "Update Contact" : "Add Contact"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Form;
