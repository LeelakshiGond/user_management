"use client";

import { UserContext } from "@/context/userContext";
import { initialUserFormData } from "@/utils";
import { useState } from "react";

export default function UserState({ children }) {
  const [open, setOpen] = useState(false);
  const [dataToEdit, setDataToEdit] = useState(null);
  const [formData, setFormData] = useState(initialUserFormData);

  return (
    <UserContext.Provider
      value={{
        dataToEdit,
        setDataToEdit,
        open,
        setOpen,
        formData,
        setFormData,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}
