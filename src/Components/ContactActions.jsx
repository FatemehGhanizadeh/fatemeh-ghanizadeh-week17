import React, { useContext,useEffect } from "react";
import styles from "./ContactActions.module.css";
import { ContactContext } from "../Context/ContactProvider";

function ContactActions() {
  const {
    state: { isSelected, selectedIds, contacts, search },
    dispatch,
  } = useContext(ContactContext);

//   useEffect(() => {
//   if (search) {
//     const timeout = setTimeout(() => {
//       dispatch({ type: "CLEAR_SEARCH" });
//     }, 3000);
//     return () => clearTimeout(timeout);
//   }
// }, [search,dispatch]);

  const deleteAllHandler = async () => {
  try {
    await Promise.all(
      selectedIds.map(async (id) => {
        const res = await fetch(`http://localhost:3001/contacts/${id}`, {
          method: "DELETE",
        });
        if (!res.ok) throw new Error(`Failed to delete contact ${id}`);
      })
    );

    dispatch({ type: "DELETE_ALL", payload: selectedIds });
    dispatch({
      type: "SET_ALERT",
      payload: `${selectedIds.length} contacts deleted`,
    });
    setTimeout(() => dispatch({ type: "SET_ALERT", payload: "" }), 3000);
    dispatch({ type: "CLEAR_SELECTION" });

  } catch (error) {
    console.error("Error deleting contacts:", error);
  }
};

  return (
    <div className={styles.container}>
      <input
        type="text"
        value={search}
        placeholder="Search by name , last name or email"
        onChange={(e) => dispatch({ type: "SEARCH" ,payload:e.target.value })}
      />
      <button
        className={styles.createButton}
        onClick={() => dispatch({ type: "TOGGLE_FORM", payload: true })}
      >
        Create
      </button>
      <button
        className={styles.deleteAllButton}
        onClick={() => {
          if (!isSelected) {
            dispatch({ type: "TOGGLE_SELECT", payload: true });
            return;
          }

          if (selectedIds.length === 0) {
            dispatch({
              type: "SET_ALERT",
              payload: "No contact has been selected yet",
            });
            setTimeout(
              () => dispatch({ type: "SET_ALERT", payload: "" }),
              3000
            );
            return;
          }

          dispatch({
            type: "SET_MODAL",
            payload: {
              isOpen: true,
              message: `Are you sure you want to delete ${selectedIds.length} selected item(s)?`,
              onConfirm: deleteAllHandler,
            },
          });
        }}
      >
        {contacts.length === 0
          ? "Select Items"
          : isSelected
          ? `Delete ${selectedIds.length}`
          : "Select Items"}
      </button>
    </div>
  );
}

export default ContactActions;
