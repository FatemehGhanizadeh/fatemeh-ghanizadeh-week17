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
      const contactToEdit = contacts.find((c) => c.id === editId);
      if (contactToEdit) {
        Object.entries(contactToEdit).forEach(([key, value]) => {
          if (key !== "id") setValue(key, value);
        });
      }
    }
  }, [isEdit, editId, contacts, setValue]);

  const closeFormHandler = () => {
    reset();
    dispatch({ type: "TOGGLE_FORM", payload: false });
    dispatch({ type: "SET_EDIT", payload: null });
  };

  const handleSuccess = (type, payload, message) => {
    dispatch({ type, payload });
    dispatch({ type: "SET_ALERT", payload: message });
    setTimeout(() => dispatch({ type: "SET_ALERT", payload: "" }), 3000);
    closeFormHandler();
  };

  const onSubmit = async (data) => {
    const payload = { ...data, id: isEdit ? editId : uuidv4() };
    const method = isEdit ? "PUT" : "POST";
    const url = `http://localhost:3001/contacts${isEdit ? `/${editId}` : ""}`;

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        console.error(`${method} request failed. Status: ${res.status}`);
        return;
      }

      const savedContact = await res.json();
      handleSuccess(
        isEdit ? "UPDATE" : "ADD",
        savedContact,
        `Contact ${isEdit ? "updated" : "added"} successfully`
      );
    } catch (error) {
      console.error("Submission error:", error);
    }
  };

  return (
    <div
      className={`${styles.formContainer} ${isFormOpen ? styles.open : styles.closed}`}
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
