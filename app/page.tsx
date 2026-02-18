"use client";
import Navbar from '@/app/components/Navbar';
import FullScreenNav from '@/app/components/FullScreenNav';
import Home from "@/app/Home/page";


export default function Page() {
 

  return (
    <div className="overflow-x-hidden">
     

      <Navbar />
      <FullScreenNav />
      <Home />
    </div>
  );
}
