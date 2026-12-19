import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center px-6 text-center">
      <img src="/images/logo.png" alt="" width={56} height={56} className="rounded-xl" />
      <h1 className="heading mt-8 mb-0 text-4xl">This page went off the curve</h1>
      <Link href="/" className="btn btn-neutral mt-8">
        Back to home
      </Link>
    </section>
  );
}
