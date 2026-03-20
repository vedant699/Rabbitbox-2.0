import React from 'react'
import Image from 'next/image'
import NextLink from 'next/link'
import { Button } from '@/components/ui/button'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@/components/ui/navigation-menu"

const courses = [
  {
    id: 1,
    name: 'HTML',
    desc: 'Learn the fundamentals of HTML and build the structure of modern web pages.',
    path: '/course/1/detail'
  },
  {
    id: 2,
    name: 'CSS',
    desc: 'Master CSS to style and design responsive, visually appealing web layouts.',
    path: '/course/2/detail'
  },
  {
    id: 3,
    name: 'React',
    desc: 'Build dynamic and interactive web applications using the React JavaScript library.',
    path: '/course/3/detail'
  },
  {
    id: 4,
    name: 'React Advanced',
    desc: 'Deep dive into advanced React concepts including hooks, state management, performance optimization, and architectural patterns.',
    path: '/course/4/detail'
  },
  {
    id: 5,
    name: 'Python',
    desc: 'Learn Python programming from basics to intermediate level, covering logic building, functions, and real-world applications.',
    path: '/course/5/detail'
  },
  {
    id: 6,
    name: 'Python Advanced',
    desc: 'Master advanced Python concepts such as OOP, modules, APIs, data processing, and automation.',
    path: '/course/6/detail'
  },
  {
    id: 7,
    name: 'Generative AI',
    desc: 'Explore prompt engineering, LLMs, embeddings, image generation, and build GenAI-powered applications.',
    path: '/course/7/detail'
  },
  {
    id: 8,
    name: 'Machine Learning',
    desc: 'Understand ML concepts, algorithms, data preprocessing, model training, evaluation, and deployment.',
    path: '/course/8/detail'
  },
  {
    id: 9,
    name: 'JavaScript',
    desc: 'Learn core JavaScript concepts, asynchronous programming, DOM manipulation, and modern ES6+ features.',
    path: '/course/9/detail'
  }
];



function Header() {
  const half = Math.ceil(courses.length / 2)
  const leftCourses = courses.slice(0, half)
  const rightCourses = courses.slice(half)

  return (
    <div className='p-4 max-w-7xl flex justify-between w-full items-center flex-row flex'>
      <div className='flex gap-2 items-center'>
        <Image src={'/logo.png'} alt='logo' width={40} height={40}/>
        <h2 className='font-bold text-4xl font-game'>CodeBox</h2> 
      </div>
      {/* Navbar */}
        <NavigationMenu>
         <NavigationMenuList className='gap-8'>
        <NavigationMenuItem>
        <NavigationMenuTrigger>Courses</NavigationMenuTrigger>
        <NavigationMenuContent>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-6 p-4 w-full max-w-[700px]'>
            <div>
              <h4 className='mb-2 font-semibold'>Courses Part 1</h4>
              <ul className='space-y-2'>
                {leftCourses.map((course) => (
                  <li key={course.id} className='p-2 border rounded-md hover:bg-gray-100 cursor-pointer'>
                    <h3 className='font-bold text-sm'>{course.name}</h3>
                    <p className='text-xs text-gray-600 mt-1'>{course.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className='mb-2 font-semibold'>Courses Part 2</h4>
              <ul className='space-y-2'>
                {rightCourses.map((course) => (
                  <li key={course.id} className='p-2 border rounded-md hover:bg-gray-100 cursor-pointer'>
                    <h3 className='font-bold text-sm'>{course.name}</h3>
                    <p className='text-xs text-gray-600 mt-1'>{course.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </NavigationMenuContent>
       </NavigationMenuItem>
       <NavigationMenuItem> 
        <NavigationMenuLink asChild>
          <NextLink href='/projects'>projects</NextLink>
        </NavigationMenuLink>
       </NavigationMenuItem>
       <NavigationMenuItem> 
        <NavigationMenuLink asChild>
          <NextLink href='/pricing'>pricing</NextLink>
        </NavigationMenuLink>
       </NavigationMenuItem>
       <NavigationMenuItem> 
        <NavigationMenuLink asChild>
          <NextLink href='/contact-us'>Contact us</NextLink>
        </NavigationMenuLink>
       </NavigationMenuItem>
       </NavigationMenuList>
       </NavigationMenu>
      {/* Signup Button */}
      <Button className='font-game text-2xl' variant={'pixel'}>Sign Up</Button>
    </div>
  )
}

export default Header
