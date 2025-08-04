const reducer = (state, action) => {
  switch (action.type) {
    case "TOGGLE_FORM":
      return { ...state, isFormOpen: action.payload };

    case "ADD":
      return { ...state, contacts: [...state.contacts, action.payload] };

    case "SET_EDIT":
      return {
        ...state,
        editId: action.payload,
        isEdit: action.payload !== null,
      };

    case "UPDATE":
      return {
        ...state,
        contacts: state.contacts.map((c) =>
          c.id === action.payload.id ? action.payload : c
        ),
      };

    case "DELETE":
      return {
        ...state,
        contacts: state.contacts.filter(
          (contact) => contact.id !== action.payload
        ),
        selectedIds: state.selectedIds.filter((sid) => sid !== action.payload),
      };

    case "SET_MODAL":
      return { ...state, modal: action.payload };

    case "CLOSE_MODAL":
      return {
        ...state,
        modal: { isOpen: false, onConfirm: null, message: "" },
      };

    case "SET_ALERT":
      return { ...state, alert: action.payload };

    case "DELETE_ALL":
      return {
        ...state,
        contacts: state.contacts.filter(
          (contact) => !action.payload.includes(contact.id)
        ),
      };
    case "CLEAR_SELECTION":
      return {
        ...state,
        selectedIds: [],
        isSelected: false,
      };

    case "TOGGLE_SELECTED_ID":
      return {
        ...state,
        selectedIds: state.selectedIds.includes(action.payload)
          ? state.selectedIds.filter((id) => id !== action.payload)
          : [...state.selectedIds, action.payload],
      };

    case "TOGGLE_SELECT":
      return { ...state, isSelected: action.payload };

    case "SEARCH":
      return { ...state, search: action.payload };

    case "CLEAR_SEARCH":
      return { ...state, search: "" };

    case "INIT_CONTACTS":
      return { ...state, contacts: action.payload };
  }
};

export default reducer;
