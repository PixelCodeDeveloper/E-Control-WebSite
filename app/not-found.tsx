import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-28 text-center">
      <h1 className="text-3xl font-extrabold">Page not found</h1>
      <Link href="/" className="btn mt-6 bg-primary text-white">Go to home</Link>
    </div>
  );
}
