"use server"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export const savePoint = async (id:string,code:string) => {

    const saveCode = await prisma.snippet.update({where:{id},data:{code}});
    revalidatePath(`/snippet/${id}`);
    redirect(`/snippet/${id}`);
}

export const deleteSnippit = async (id:string) => {
    await prisma.snippet.delete({where:{id}});
    revalidatePath(`/`);
    redirect(`/`);
}

export const createSnippit = async (prevstate:{message:string},formData:FormData) => {
      try {
        const title = formData.get("title");
        const code = formData.get('code');

        if(typeof title !== "string" || title.length < 5)
        {
            return { message: "Title is required and must be longer" };
        }

        if(typeof code !== "string" || code.length < 8)
        {
            return { message: "code is required and must be longer" };
        }

        await prisma.snippet.create({data:{title,code}});

        revalidatePath('/');
      } catch (error) {
        if(error instanceof Error)
        {
            return {message:error.message}
        }else{
            return {message:"something went worng"};
        }
      }
      redirect('/');
}