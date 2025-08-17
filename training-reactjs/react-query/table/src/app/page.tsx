"use client";

import { Suspense } from "react";
import PageContent from "./PageContent";

export default function Page() {
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-6">Products Table</h1>
      <Suspense fallback={<p className="text-gray-500">Loading table...</p>}>
        <PageContent />
      </Suspense>
    </main>
  );
}
