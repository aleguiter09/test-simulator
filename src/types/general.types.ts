import { Database } from "./database.types";

type Omit<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>;
export type PartialExcept<T, K extends keyof T> = Omit<T, K> &
  Partial<Pick<T, K>>;

export type QuestionType = Database["public"]["Enums"]["question_types"];

export type Exam = Omit<
  Database["public"]["Tables"]["exams"]["Row"],
  "user_id"
>;

export type AnswerMC = Database["public"]["Tables"]["answers_mc"]["Row"];
export type AnswerTF =
  Database["public"]["Tables"]["answers_true_false"]["Row"];

export type Question = Omit<
  Database["public"]["Tables"]["questions"]["Row"],
  "created_at"
>;

export type Option = Database["public"]["Tables"]["question_mc"]["Row"];

export type TrueFalse =
  Database["public"]["Tables"]["question_true_false"]["Row"];

export type OptionInsert = Omit<Option, "question_id">;

type NewQuestionBase = Omit<Question, "id">;

type NewQuestionTrueFalse = NewQuestionBase & {
  type: "true_false";
  trueFalse: boolean;
};

type NewQuestionMultipleChoice = NewQuestionBase & {
  type: "multiple_choice";
  options: OptionInsert[];
};

export type NewQuestion = NewQuestionTrueFalse | NewQuestionMultipleChoice;
