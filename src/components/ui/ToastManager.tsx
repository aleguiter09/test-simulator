"use client";
import { Toaster } from "./sonner";
import { Toaster as Sonner } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

export function ToastManager({ ...props }: ToasterProps) {
  return (
    <Toaster
      duration={3000}
      swipeDirections={["left", "right"]}
      position="bottom-center"
      {...props}
    />
  );
}
