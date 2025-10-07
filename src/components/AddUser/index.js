"use client";

import { useContext, useState } from "react";
import { Button } from "../ui/button";
import { initialUserFormData, userFormControl } from "@/utils";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createUser, updateUser } from "@/action";
import { UserContext } from "@/context/userContext";

export default function AddUser() {
  const { open, setOpen, formData, setFormData, dataToEdit, setDataToEdit } =
    useContext(UserContext);

  const handleSubmit = async () => {
    try {
      const user =
        dataToEdit !== null
          ? await updateUser(dataToEdit, formData, "/usermanagement")
          : await createUser(formData, "/usermanagement");

      if (user.success) {
        setOpen(false);
        setFormData(initialUserFormData);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex justify-end items-center">
      <Button onClick={() => setOpen(true)}>Add User</Button>

      <Dialog
        open={open}
        onOpenChange={() => {
          setOpen(false);
          setFormData(initialUserFormData);
          setDataToEdit(null);
        }}
      >
        <DialogContent className="sm:max-w-[425px]">
          <form action={handleSubmit}>
            <DialogHeader>
              <DialogTitle>
                {" "}
                {dataToEdit !== null ? "Edit User" : "Add User"}
              </DialogTitle>
            </DialogHeader>
            <div className="grid gap-4">
              {userFormControl.map((s) => (
                <div className="grid gap-3" key={s.name}>
                  <Label htmlFor="name-1">{s.label}</Label>
                  <Input
                    id={s.name}
                    name={s.name}
                    placeholder={s.label}
                    type={s.type}
                    value={formData[s.name] ?? ""}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        [s.name]: event.target.value,
                      })
                    }
                  />
                </div>
              ))}
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button type="submit">
                {dataToEdit !== null ? "Update" : "Submit"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
