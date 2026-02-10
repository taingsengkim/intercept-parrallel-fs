import React from "react";

export default function ItcLayout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <div>
      {modal}
      <div>{children}</div>
    </div>
  );
}
