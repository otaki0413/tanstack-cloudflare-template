import type { Props } from "./index.server";

export default function HomePage({ greeting }: Props) {
  return (
    <main className="grid min-h-screen place-items-center">
      <div className="text-center">
        <h1 className="text-5xl font-bold">Hello World!</h1>
        <p className="mt-4 text-lg text-gray-600">{greeting}</p>
      </div>
    </main>
  );
}
