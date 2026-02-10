import { UserType } from "@/public/lib/user-type";
import Image from "next/image";

export default async function ProductDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const res = await fetch(`https://api.escuelajs.co/api/v1/users/${id}`);
  const data: UserType = await res.json();
  return (
    <div>
      <h1>{data.name}</h1>
      <p>{data.email}</p>
      <Image
        src={data.avatar}
        alt={data.name}
        className="w-50 h-50"
        width={50}
        height={50}
      />
    </div>
  );
}
