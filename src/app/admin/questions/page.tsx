import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getQuestions } from "@/services/questions";
import { DeleteButton } from "@/components/DeleteButton";

export default async function QuestionsPage() {
  const questions = await getQuestions();

  return (
    <ul className="flex flex-col gap-2">
      {questions?.map((q, idx) => (
        <li
          key={q.id}
          className="px-4 py-2 rounded-lg shadow flex justify-between items-center bg-white"
        >
          <p className="text-sm">
            {idx + 1}. {q.question}
          </p>
          <div className="space-x-2 flex items-center">
            <DeleteButton id={q.id} />
            <Button asChild variant="outline" size="sm">
              <Link href={`/admin/questions/${q.id}/edit`}>Editar</Link>
            </Button>
          </div>
        </li>
      ))}
    </ul>
  );
}
