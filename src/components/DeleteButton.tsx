"use client";
import { useServerAction } from "@/hooks/useServerAction";
import { Button } from "./ui/button";
import { deleteQuestion } from "@/services/questions";

export function DeleteButton({ id }: Readonly<{ id: string }>) {
  const { execute, loading } = useServerAction(deleteQuestion, {
    showToast: true,
    successMessage: "Pregunta eliminada con éxito",
    errorMessage: "Error al eliminar la pregunta",
  });

  return (
    <Button
      variant="destructive"
      size="sm"
      loading={loading}
      onClick={async () => await execute(id)}
    >
      Delete
    </Button>
  );
}
