import { UserType } from "@/public/lib/user-type";

export default async function getUsers(id: string) {
  const res = await fetch(`https://api.escuelajs.co/api/v1/users/${id}`);
  const data: UserType = await res.json();
  return data;
}
