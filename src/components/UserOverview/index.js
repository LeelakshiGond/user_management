"use client";

import { deleteUser } from "@/action";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "../ui/button";
import { useContext } from "react";
import { UserContext } from "@/context/userContext";

export default function UserOverview({ getData }) {
  const { setOpen, setDataToEdit, setFormData } = useContext(UserContext);
  const handleDelete = async (id) => {
    const deleteUse = await deleteUser(id, "/usermanagement");
    console.log(deleteUse);
  };

  const handleOpen = (data, id) => {
    setOpen(true);
    setDataToEdit(id);
    setFormData({
      userName: data.userName,
      email: data.email,
      password: data.password,
      address: data.address,
    });
  };

  return (
    <div className="grid gap-4">
      {getData.data?.map((s, index) => (
        <Card key={index}>
          <CardHeader>
            <CardTitle>{s.userName}</CardTitle>
          </CardHeader>
          <CardContent>
            <p>{s.email}</p>
            <p>{s.address}</p>
          </CardContent>
          <CardFooter className="flex justify-between items-center">
            <Button onClick={() => handleOpen(s, s._id)}>Edit</Button>
            <Button onClick={() => handleDelete(s._id)}>Delete</Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
