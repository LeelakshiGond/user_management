"use server";

import { connectToDB } from "@/database";
import User from "@/models/user";
import { revalidatePath } from "next/cache";

export async function createUser(formData, path) {
  await connectToDB();
  try {
    const newUser = await User.create(formData);

    if (newUser) {
      revalidatePath(path);
      return {
        success: true,
        data: JSON.parse(JSON.stringify(newUser)),
        message: "User created successfully",
      };
    } else {
      return {
        success: false,
        message: "Something went wrong",
      };
    }
  } catch (error) {
    console.log(error);

    return {
      success: false,
      message: "Something went wrong",
    };
  }
}

export async function getUser() {
  await connectToDB();
  try {
    const user = await User.find({});

    if (user) {
      return {
        success: true,
        data: JSON.parse(JSON.stringify(user)),
        message: "User fecthed succesfuuly",
      };
    }
  } catch (error) {
    return {
      success: false,
      message: "somthing went wrong",
    };
  }
}

export async function updateUser(id, formData, path) {
  console.log(id, formData, ";;;;;;;;;;;;;;;;;;;;;;;;;;;;;");
  await connectToDB();
  try {
    const { userName, email, password, address } = formData;
    const updtaedUser = await User.findByIdAndUpdate(
      { _id: id },
      { userName, email, password, address },
      { new: true }
    );
    if (updtaedUser) {
      revalidatePath(path);
      return {
        success: true,
        message: "User updated succsessfully",
        // data: JSON.parse(JSON.stringify(updtaedUser)),
      };
    } else {
      return {
        success: false,
        message: "something went wrong",
      };
    }
  } catch (error) {
    console.log(error);
    return {
      success: false,
      message: "something went wrong",
    };
  }
}

export async function deleteUser(id, path) {
  await connectToDB();
  try {
    const deleteUser = await User.findByIdAndDelete(id);
    if (deleteUser) {
      revalidatePath(path);
      return {
        success: true,
        message: "User deleted successfully",
      };
    } else {
      return {
        success: false,
        message: "something went wrong",
      };
    }
  } catch (error) {
    console.log(error);
    return {
      success: false,
      message: "something went wrong",
    };
  }
}
