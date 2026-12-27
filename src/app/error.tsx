"use client";
import Link from "next/link";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main id="main" className="wrap placeholder">
      <h1>We couldn’t load this page.</h1>
      <div className="actions">
        <button className="btn" onClick={reset}>
          Try again
        </button>
        <Link className="textlink" href="/">
          Home
        </Link>
      </div>
    </main>
  );
}
