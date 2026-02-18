"use client"
import Video from "@/app/components/Video";
import HomeHeroText from "@/app/components/HomeHeroText";
import HomeBottomText from "@/app/components/HomeBottomText";

const Home = () => {
  return (
    <div className="text-white bg-black">
      {/* Fullscreen fixed video background */}
      <div className="h-screen w-screen fixed top-0 left-0">
        <Video />
      </div>

      {/* Foreground content */}
      <div className="h-screen w-screen relative pb-5 overflow-hidden flex flex-col justify-between">
        <HomeHeroText />
        <HomeBottomText />
      </div>
    </div>
  )
}

export default Home
