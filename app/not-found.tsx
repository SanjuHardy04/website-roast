import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
      <h2 className="text-4xl font-bold uppercase tracking-widest text-white">Not Found</h2>
      <p className="text-zinc-500 uppercase tracking-widest">Could not find requested resource</p>
      <Link href="/" className="px-4 py-2 bg-white text-black inline-flex uppercase tracking-widest text-xs font-bold hover:bg-zinc-200">
        Return Home
      </Link>
    </div>
  );
}
