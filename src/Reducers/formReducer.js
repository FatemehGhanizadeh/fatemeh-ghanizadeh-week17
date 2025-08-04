// const initialState = {
//   contact: {
//     name: "",
//     lastName: "",
//     email: "",
//     phone: "",
//   },
//   message: { emailMessage: "", nameMessage: "" },
//   isFormValid: false,
// };

// const formReducer = (formState, action) => {
//   switch (action.type) {
//     case "CHANGE_INPUT": {
//       const { name, value } = action.payload;
//       const emailRegex = /^\S+@\S+\.\S+$/;
//       let updatedMessage = { ...formState.message };

//       if (name === "name" && value.length < 7) {
//         updatedMessage.nameMessage =
//           "The name must contain at least 7 characters.";
//       } else if (name === "email" && !emailRegex.test(value)) {
//         updatedMessage.emailMessage = "Please enter a valid email";
//       } else {
//         updatedMessage[`${name}Message`] = "";
//       }

//       const updatedContact = { ...formState.contact, [name]: value };

//       const isFormValid =
//         updatedContact.name.length >= 7 &&
//         emailRegex.test(updatedContact.email);

//       return {
//         ...formState,
//         isFormValid: isFormValid,
//         contact: updatedContact,
//         message: updatedMessage,
//       };
//     }

//     case "RESET_FORM":
//       return initialState;

//     case "SET_FORM":
//       return {
//         ...formState,
//         contact: action.payload,
//         message: { emailMessage: "", nameMessage: "" },
//         isFormValid: true,
//       };
//   }
// };

// export { formReducer, initialState };
