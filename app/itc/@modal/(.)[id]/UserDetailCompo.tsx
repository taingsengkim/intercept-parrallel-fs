"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { UserType } from "@/public/lib/user-type";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { use } from "react";
export default function UserDetail({ user }: { user: Promise<UserType> }) {
  const router = useRouter();
  const u: UserType = use(user);

  return (
    <Dialog open={true} onOpenChange={() => router.back()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{u.name}</DialogTitle>
          <DialogDescription>{u.email}</DialogDescription>
          <DialogDescription>{u.role}</DialogDescription>
        </DialogHeader>

        <Image
          src={u.avatar}
          alt={u.name}
          width={600}
          height={400}
          className="object-cover rounded-4xl w-full h-100"
          unoptimized={true} // allows any external avatar
        />
      </DialogContent>
    </Dialog>
  );
}
