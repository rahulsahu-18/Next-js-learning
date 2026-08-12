"use client"

import { savePoint } from "@/actions";
import { Snippet } from "@/generated/prisma/browser"
import { Editor } from "@monaco-editor/react"
import { useState } from "react"
import { Button } from "./ui/button";
// export interface Snippet {
//   id: string;
//   title: string;
//   code: string;
//   createdAt: Date;
// }
function EditSnippit({ snippet }: { snippet: Snippet } ) {
    const [code,setCode] = useState(snippet.code);
    const changeEvenHandler = (value:string = "") => {
    setCode(value);
  }

  const saveSnippetAction = savePoint.bind(null,snippet.id,code);
  return (
    <div className="flex flex-col gap-4">
      <form action={saveSnippetAction} className="flex items-center justify-between">
        <h1 className="font-bold text-xl">Your Code Editor:</h1>
        <Button type="submit">Save</Button>
      </form>
      <Editor
        height="40vh"
        theme="vs-dark"
        defaultLanguage="javascript"
        defaultValue={code}
        onChange={changeEvenHandler}
      />
    </div>
  )
}

export default EditSnippit
