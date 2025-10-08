"use server";

import { createClient } from "@/lib/supabase/server";
import { NewQuestion, Question } from "@/types/general.types";
import { revalidatePath } from "next/cache";

export const getQuestions = async (): Promise<Question[]> => {
  const supabase = await createClient();
  const { data } = await supabase.from("questions").select("*");

  return data ?? [];
};

export const getCompleteQuestionById = async (
  id: string
): Promise<NewQuestion | null> => {
  const supabase = await createClient();
  const { data } = await supabase
    .from("questions")
    .select("explanation, question, type")
    .eq("id", id)
    .single();

  if (!data) return null;

  if (data.type === "multiple_choice") {
    const { data: options } = await supabase
      .from("question_mc")
      .select("id, is_correct, label")
      .eq("question_id", id);

    return { ...data, type: data.type, options: options ?? [] };
  } else if (data.type === "true_false") {
    const { data: tf } = await supabase
      .from("question_true_false")
      .select("*")
      .eq("question_id", id)
      .single();

    return { ...data, type: data.type, trueFalse: tf?.correct_answer ?? false };
  } else {
    return null;
  }
};

export const saveQuestion = async (question: NewQuestion) => {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("questions")
    .insert({
      question: question.question,
      type: question.type,
      explanation: question.explanation,
    })
    .select()
    .single();

  if (!data || error) {
    console.error(error.message);
    throw new Error(error?.message || "Error saving question");
  }

  if (question.type === "multiple_choice") {
    const { error } = await supabase.from("question_mc").insert(
      question.options.map((opt) => ({
        question_id: data.id,
        label: opt.label,
        is_correct: opt.is_correct,
      }))
    );

    if (error) {
      console.error(error.message);
      throw new Error(error.message);
    }
  } else if (question.type === "true_false") {
    const { error } = await supabase.from("question_true_false").insert({
      question_id: data.id,
      correct_answer: question.trueFalse,
    });

    if (error) {
      console.error(error.message);
      throw new Error(error.message);
    }
  }
};

export const deleteQuestion = async (id: string) => {
  const supabase = await createClient();
  const { error } = await supabase.from("questions").delete().eq("id", id);

  if (error) {
    console.error(error.message);
    throw new Error(error.message);
  }

  revalidatePath("/admin/questions");
};

export const updateQuestion = async (id: string, question: NewQuestion) => {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("questions")
    .update({
      question: question.question,
      type: question.type,
      explanation: question.explanation,
    })
    .eq("id", id)
    .select()
    .single();

  if (!data || error) {
    console.error(error.message);
    throw new Error(error.message || "Error updating question");
  }

  if (question.type === "multiple_choice") {
    // For simplicity, delete existing options and re-insert
    const { error: delError } = await supabase
      .from("question_mc")
      .delete()
      .eq("question_id", id);

    if (delError) {
      console.error(delError.message);
      throw new Error(delError.message);
    }

    const { error: insError } = await supabase.from("question_mc").insert(
      question.options.map((opt) => ({
        question_id: data.id,
        label: opt.label,
        is_correct: opt.is_correct,
      }))
    );

    if (insError) {
      console.error(insError.message);
      throw new Error(insError.message);
    }
  } else if (question.type === "true_false") {
    const { error: tfError } = await supabase
      .from("question_true_false")
      .update({ correct_answer: question.trueFalse })
      .eq("question_id", id);

    if (tfError) {
      console.error(tfError.message);
      throw new Error(tfError.message);
    }
  }

  revalidatePath("/admin/questions");
};
