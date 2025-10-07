import AddUser from "@/components/AddUser";
import UserOverview from "@/components/UserOverview";
import { deleteUser, getUser } from "@/action";

export default async function UserManagement() {
  const getData = await getUser();
  return (
    <div>
      <AddUser />

      <UserOverview getData={getData} />
    </div>
  );
}
