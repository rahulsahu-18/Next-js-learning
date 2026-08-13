// import { useParams } from 'next/navigation'
import { Button } from '@/components/ui/button';
import { prisma } from '@/lib/prisma';
import { Copy, Pencil, Trash } from 'lucide-react';
import * as actions from "@/actions";
import Link from 'next/link';
import React from 'react'

async function customSnippit({params}:{params:Promise<{id:string}>;}) {
  const Params = await params;
  const id = Params.id;
  const snippet = await prisma.snippet.findUnique({
    where:{id}
  })

  if(!snippet){
   return <h1>Snippet not found</h1>
  }

  const deletePoint = actions.deleteSnippit.bind(null,id);
  

  return (
    <div className="mx-auto mt-8 w-full max-w-4xl overflow-hidden rounded-xl border bg-card shadow-sm">
  {/* Header */}
  <div className="flex items-center justify-between border-b bg-muted/40 px-5 py-3">
    <div>
      <h2 className="text-lg font-semibold">{snippet.title}</h2>
      <p className="text-sm text-muted-foreground">
        Code Snippet
      </p>
    </div>

    <div className="flex gap-2">
      <Button variant="outline" size="sm">
        <Copy className="mr-2 h-4 w-4" />
        Copy
      </Button>
      <Link href={`/snippet/${snippet.id}/edit`}>
      <Button size="sm">
        <Pencil className="mr-2 h-4 w-4" />
        Edit
      </Button>
      </Link>
      <form action={deletePoint}>
      <Button size="sm" type='submit'>
        <Trash className="mr-2 h-4 w-4" />
        delete
      </Button>
      </form>
    </div>
  </div>
  <div className="overflow-x-auto bg-zinc-950 p-5">
    <pre className="font-mono text-sm leading-6 text-zinc-100">
      <code>{snippet.code}</code>
    </pre>
  </div>
</div>
  )
}

export default customSnippit

export async function generateStaticParams() {
  const snippts = await prisma.snippet.findMany();

  snippts.map((snippit) => {
    return {id:snippit.id}
  })
}