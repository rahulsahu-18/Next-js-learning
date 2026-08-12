import EditSnippit from '@/components/EditSnippit'
import { Button } from '@/components/ui/button';
import { prisma } from '@/lib/prisma';
import React from 'react'

async function editPage({params}:{params:Promise<{id:string}>;}) {
  const Params = await params
  const id = Params.id;

  const snippt = await prisma.snippet.findUnique({
    where:{id}
  })
   async function handelSave()
   {

   }
  if(!snippt){
    return <h2>snippet not found</h2>;
  }
  return (
    <div>
        <EditSnippit snippet={snippt}/>
    </div>
  )
}

export default editPage