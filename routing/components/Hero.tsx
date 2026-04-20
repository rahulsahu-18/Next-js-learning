import Image from 'next/image'
import type { StaticImageData } from "next/image";
import React from 'react'
type HeroProps={
  image:StaticImageData,
  title:string,
  alt:string
}
function Hero({ image, title, alt }: HeroProps) {
  return (
    <div>
      <div className="relative h-screen">
      <div className="absolute -z-10 inset-0">
        <Image src={image} fill alt={alt} style={{ objectFit: "cover" }} />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900"/>
      </div>
      <div className="flex items-center justify-center pt-64">
        <h1 className="font-bold text-6xl">{title}</h1>
      </div>
    </div>
    </div>
  )
}

export default Hero