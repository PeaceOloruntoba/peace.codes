export default function PageHeading({ title, description }: { title: string; description: string }) {
  return (
    <header className="bg-zinc-50 px-6 pb-2 pt-28 dark:bg-zinc-950 sm:pt-32">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">{description}</p>
      </div>
    </header>
  );
}
