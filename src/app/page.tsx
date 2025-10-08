import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center">
      Home page
      <Link
        href="/admin/questions/new"
        className="text-blue-500 underline mt-4"
      >
        Go to New Question
      </Link>
    </main>
  );
}
