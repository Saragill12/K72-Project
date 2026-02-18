"use client"
import React from "react"
import Link from "next/link"

const HomeBottomText = () => {
  return (
    <div className="font-[font2] flex items-center justify-center gap-2">
      <p className="absolute lg:w-[17vw] w-64 lg:right-1 right-0 bottom-28 lg:bottom-35 font-[font1] lg:text-xs text-xs lg:leading-relaxed leading-tight">
        {/* your text here */}
        K72 is an agency that builds brands from every angle. Today, tomorrow and years from now. We think the best sparks fly when comfort zones get left behind and friction infuses our strategies, brands and communications with real feeling. We’re transparent, honest and say what we mean, and when we believe in something, we’re all in.
      </p>

      <div className="lg:border-3 border-2 hover:border-[#D3FD50] hover:text-[#D3FD50] lg:h-30 flex items-center px-3 pt-1 lg:px-14 border-white rounded-full uppercase">
        <Link href="/projects" className="text-[6vw] lg:mt-3">
          Projects
        </Link>
      </div>

      <div className="lg:border-3 border-2 hover:border-[#D3FD50] hover:text-[#D3FD50] lg:h-30 flex items-center px-3 pt-1 lg:px-14 border-white rounded-full uppercase">
        <Link href="/agence" className="text-[6vw] lg:mt-3">
          agence
        </Link>
      </div>
    </div>
  )
}

export default HomeBottomText
