import { Button } from "@/components/ui/button";
import Header from "./_components/Header";
import Image from "next/image";
import Hero from "./_components/Hero";

/**
 * Default page of the application.
 * @returns 
 */

export default function Home() {
  return (
   <div className='flex flex-col items-center'>
    {/* header / Navbar */}
    <Header />

    {/* Hero Section */}
    <Hero />
    
   </div> 
  );
}
