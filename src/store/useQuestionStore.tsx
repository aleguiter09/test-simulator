import { OptionInsert, QuestionType } from "@/types/general.types";
import { create } from "zustand";

type QuestionState = {
  type: QuestionType;
  text: string;
  explanation: string | null;
  options: OptionInsert[];
  trueFalse: boolean;
  setType: (type: QuestionType) => void;
  setText: (text: string) => void;
  setExplanation: (exp: string | null) => void;
  setOptions: (opts: OptionInsert[]) => void;
  setTrueFalse: (isTrue: boolean) => void;
  resetQuestion: () => void;
};

export const useQuestionStore = create<QuestionState>((set) => ({
  type: "multiple_choice",
  text: "",
  explanation: null,
  options: [{ id: "A", label: "Opción A", is_correct: false }],
  trueFalse: false,
  setType: (type) => set({ type }),
  setText: (text) => set({ text }),
  setExplanation: (exp) => set({ explanation: exp }),
  setOptions: (opts) => set({ options: opts }),
  setTrueFalse: (isTrue) => set({ trueFalse: isTrue }),
  resetQuestion: () =>
    set({
      type: "multiple_choice",
      text: "",
      explanation: null,
      options: [{ id: "A", label: "Opción A", is_correct: false }],
      trueFalse: false,
    }),
}));
