import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function Home() {
  const snippets = await prisma.snippet.findMany();

  return (
    <div className="p-6">
      <div className="font-bold text-4xl">Home</div>

      <div className="flex items-center justify-between mt-6">
        <h1 className="text-2xl font-semibold">Snippets</h1>

       <Link href={"/snippet/new"}><Button>Add</Button></Link> 
      </div>

      <div className="mt-6 space-y-4">
        {snippets.length === 0 ? (
          <p>No snippets found.</p>
        ) : (
          snippets.map((snippet) => (
            <div
              key={snippet.id}
              className="flex items-center justify-between border rounded-lg p-4"
            >
              <h2 className="font-semibold text-lg">
                {snippet.title}
              </h2>

              <Link href={`/snippet/${snippet.id}`}>
                <Button variant="outline">
                  View
                </Button>
              </Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
}