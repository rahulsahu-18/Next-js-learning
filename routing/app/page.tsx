import Image from "next/image";
import ollama from '../public/meta llama3-8b.png'
import Hero from "@/components/Hero";
export default function Home() {
  return (
    <div className="">
      <Hero image={ollama} title={"ollama image"} alt={"img"}/>
    </div>
  );
}
