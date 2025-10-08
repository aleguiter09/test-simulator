"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getCompleteQuestionById, updateQuestion } from "@/services/questions";
import { useQuestionStore } from "@/store/useQuestionStore";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { NewQuestion, QuestionType } from "@/types/general.types";
import { MultipleChoice } from "@/components/MultipleChoice";
import { TrueFalse } from "@/components/TrueFalse";
import { useServerAction } from "@/hooks/useServerAction";

export default function EditQuestionPage() {
  const { id } = useParams();

  const { execute, loading } = useServerAction(updateQuestion, {
    showToast: true,
    successMessage: "Pregunta guardada con éxito",
    errorMessage: "Error al guardar la pregunta",
  });

  const {
    type,
    setType,
    text,
    setText,
    explanation,
    setExplanation,
    options,
    setOptions,
    trueFalse,
    setTrueFalse,
  } = useQuestionStore();

  const load = async () => {
    if (!id) return;

    const question = await getCompleteQuestionById(id as string);

    if (!question) return;

    setType(question.type);
    setText(question.question);
    setExplanation(question.explanation || "");

    if (question.type === "multiple_choice") {
      setOptions(question.options);
    } else if (question.type === "true_false") {
      setTrueFalse(question.trueFalse);
    }
  };

  useEffect(() => {
    load();
  }, [id]);

  const handleUpdate = async () => {
    const question: NewQuestion = {
      type,
      question: text,
      explanation,
      options,
      trueFalse,
    };

    await execute(id as string, question);
  };

  return (
    <>
      <h1 className="text-xl font-bold">Editar Pregunta</h1>

      <Input
        placeholder="Escribe la pregunta..."
        className="bg-white"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <Select value={type} onValueChange={(v) => setType(v as QuestionType)}>
        <SelectTrigger className="bg-white">
          <SelectValue placeholder="Tipo de pregunta" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="true_false">Verdadero / Falso</SelectItem>
          <SelectItem value="multiple_choice">Multiple Choice</SelectItem>
        </SelectContent>
      </Select>

      {type === "multiple_choice" && <MultipleChoice />}
      {type === "true_false" && <TrueFalse />}

      <Button loading={loading} onClick={handleUpdate}>
        Actualizar
      </Button>
    </>
  );
}
