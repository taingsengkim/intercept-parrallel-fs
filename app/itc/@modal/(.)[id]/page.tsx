import { UserType } from "@/public/lib/user-type";
import UserDetail from "./UserDetailCompo";
import getUsers from "@/lib/fetching/user-data";
export default async function ModalPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const data = getUsers(id);
  return <UserDetail user={data} />;
}
