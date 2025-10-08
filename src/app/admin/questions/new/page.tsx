"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MultipleChoice } from "@/components/MultipleChoice";
import { NewQuestion, QuestionType } from "@/types/general.types";
import { saveQuestion } from "@/services/questions";
import { useQuestionStore } from "@/store/useQuestionStore";
import { TrueFalse } from "@/components/TrueFalse";
import { useServerAction } from "@/hooks/useServerAction";

export default function NewQuestionPage() {
  const { execute, loading } = useServerAction(saveQuestion, {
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
    options,
    trueFalse,
    resetQuestion,
  } = useQuestionStore();

  const handleSave = async () => {
    const question: NewQuestion = {
      type,
      question: text,
      explanation,
      options,
      trueFalse,
    };

    await execute(question);
    resetQuestion();
  };

  return (
    <>
      <h1 className="text-xl font-bold">Nueva Pregunta</h1>

      <Input
        placeholder="Escribe la pregunta..."
        className="bg-white"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <Select
        onValueChange={(v) => setType(v as QuestionType)}
        defaultValue="multiple_choice"
      >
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

      <Button onClick={handleSave} loading={loading}>
        Guardar
      </Button>
    </>
  );
}
