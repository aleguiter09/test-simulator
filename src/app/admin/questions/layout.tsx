import { Button } from "@/components/ui/button";
import { ToastManager } from "@/components/ui/ToastManager";
import Link from "next/link";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="p-6 space-y-4">
      <div className="flex justify-between items-center ">
        <h1 className="text-2xl font-bold">Preguntas</h1>
        <div className="flex gap-2">
          <Button asChild>
            <Link href="/admin/questions">Ver Preguntas</Link>
          </Button>

          <Button asChild>
            <Link href="/admin/questions/new">Nueva Pregunta</Link>
          </Button>
        </div>
      </div>
      {children}
      <ToastManager />
    </div>
  );
}
