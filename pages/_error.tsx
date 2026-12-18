import type { ErrorPageProps } from "@void/react";

export default function ErrorPage({ error }: ErrorPageProps) {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold text-red-600">エラー</h1>
      <p>{error.message}</p>
    </div>
  );
}
