"use client"
import React from 'react'
import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const skills = [
  { title: 'Referral', percent: 100 },
  { title: 'Supa', percent: 90 },
  { title: 'Teams', percent: 80 },
  { title: 'Treasure', percent: 70 },
  { title: 'Coal', percent: 60 },
  { title: 'Platinum', percent: 50 },
  { title: 'Bronze', percent: 25 },
  { title: 'Silver', percent: 10 },
  { title: 'Diamond', percent: 5 },
  { title: 'Gold', percent: 0 },
];
const TeamsPage = () => {
  const [currentSkill, setCurrentSkill] = useState(skills[0]);
  const circumference = 2 * Math.PI * 120;
  return (
    <div className=' flex flex-col align-middle items-center justify-center'>
         <h2 className="font-bold text-3xl text-white mt-3 mb-3"> 
      Your Team Dashboard
      </h2>
      <div>
      <div className=" flex justify-center items-center">
  
  <div className=" max-w-5xl mx-6 rounded-xl bg-blue-800">
    
    <div className="  flex flex-col align-middle items-start justify-start ">
      <div className=" flex flex-row justify-between m-2 ">
  <div className="p-4 rounded-full text-sm text-white ">Loading your referral link</div>
  <button className="bg-blue-500 text-sm  rounded-full px-2">copy</button>
      </div>
      <div className=" flex flex-row justify-between m-2 ">
  <div className="p-4 rounded-full text-sm text-white ">Loading your referral  code</div>
  <button className="bg-blue-500 text-sm  rounded-full p-2">copy</button>
      </div>
    <Link className="hover:underline" href="/account">
      <button className="text-white font-semibold m-3 px-4">
        View account
        <svg xmlns="http://www.w3.org/2000/svg" className="inline-block h-6 w-6 group-hover:translate-x-2 transition delay-100 transition-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
</svg>
      </button>
      </Link>
    </div>
  </div>
  
</div>
      </div>
      <div className="grid mx-12 text-gray-100 my-4  place-content-center">
      <h2 className="font-bold text-xl text-blue-600 mt-6 mb-3 text-center"> 
      Your Task Analytics
      </h2>
      <section className="p-6 space-y-6 bg-gray-800 rounded-xl md:grid md:grid-cols-2 md:gap-4 sm:space-y-0">
        <div className="grid grid-cols-2 gap-6">
          {skills.map((skill) => (
            <button
              key={skill.title}
              onClick={() => setCurrentSkill(skill)}
              className={`px-4 py-2 text-xl transition bg-blue-600 rounded-md h-14 w-32 hover:bg-blue-700 ${
                currentSkill.title === skill.title ? 'font-bold ring-2 ring-gray-100' : ''
              }`}
            >
              {skill.title}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-center relative">
          <svg className="transform -rotate-90 w-72 h-72">
            <circle
              cx="145"
              cy="145"
              r="120"
              stroke="currentColor"
              strokeWidth="30"
              fill="transparent"
              className="text-gray-700"
            />
            <motion.circle
              cx="145"
              cy="145"
              r="120"
              stroke="currentColor"
              strokeWidth="30"
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={circumference - (currentSkill.percent / 100) * circumference}
              className="text-blue-500"
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: circumference - (currentSkill.percent / 100) * circumference }}
              transition={{ duration: 0.5 }}
            />
          </svg>
          <span className="absolute text-5xl">{currentSkill.percent}%</span>
        </div>
      </section>
    </div>
<div className="min-h-screen bg-gray-50/50">
<h2 className="font-bold text-xl text-black mt-6 mb-3 text-center"> 
      Your Team Detals
      </h2>
  <div className="p-4 xl:ml-80">
    <div className="mt-12">
      <div className="mb-12 grid gap-y-10 gap-x-6 md:grid-cols-2 xl:grid-cols-4">
        <div className="relative flex flex-col bg-clip-border rounded-xl bg-white text-gray-700 shadow-md">
          <div className="bg-clip-border mx-4 rounded-xl overflow-hidden bg-gradient-to-tr from-blue-600 to-blue-400 text-white shadow-blue-500/40 shadow-lg absolute -mt-4 grid h-16 w-16 place-items-center">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-6 h-6 text-white">
              <path d="M12 7.5a2.25 2.25 0 100 4.5 2.25 2.25 0 000-4.5z"></path>
              <path fill-rule="evenodd" d="M1.5 4.875C1.5 3.839 2.34 3 3.375 3h17.25c1.035 0 1.875.84 1.875 1.875v9.75c0 1.036-.84 1.875-1.875 1.875H3.375A1.875 1.875 0 011.5 14.625v-9.75zM8.25 9.75a3.75 3.75 0 117.5 0 3.75 3.75 0 01-7.5 0zM18.75 9a.75.75 0 00-.75.75v.008c0 .414.336.75.75.75h.008a.75.75 0 00.75-.75V9.75a.75.75 0 00-.75-.75h-.008zM4.5 9.75A.75.75 0 015.25 9h.008a.75.75 0 01.75.75v.008a.75.75 0 01-.75.75H5.25a.75.75 0 01-.75-.75V9.75z" clip-rule="evenodd"></path>
              <path d="M2.25 18a.75.75 0 000 1.5c5.4 0 10.63.722 15.6 2.075 1.19.324 2.4-.558 2.4-1.82V18.75a.75.75 0 00-.75-.75H2.25z"></path>
            </svg>
          </div>
          <div className="p-4 text-right">
            <p className="block antialiased font-sans text-sm leading-normal font-normal text-blue-gray-600">Today's Money</p>
            <h4 className="block antialiased tracking-normal font-sans text-2xl font-semibold leading-snug text-blue-gray-900">$53k</h4>
          </div>
          <div className="border-t border-blue-gray-50 p-4">
            <p className="block antialiased font-sans text-base leading-relaxed font-normal text-blue-gray-600">
              <strong className="text-green-500">+55%</strong>&nbsp;than last week
            </p>
          </div>
        </div>
        <div className="relative flex flex-col bg-clip-border rounded-xl bg-white text-gray-700 shadow-md">
          <div className="bg-clip-border mx-4 rounded-xl overflow-hidden bg-gradient-to-tr from-pink-600 to-pink-400 text-white shadow-pink-500/40 shadow-lg absolute -mt-4 grid h-16 w-16 place-items-center">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-6 h-6 text-white">
              <path fill-rule="evenodd" d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z" clip-rule="evenodd"></path>
            </svg>
          </div>
          <div className="p-4 text-right">
            <p className="block antialiased font-sans text-sm leading-normal font-normal text-blue-gray-600">Today's Users</p>
            <h4 className="block antialiased tracking-normal font-sans text-2xl font-semibold leading-snug text-blue-gray-900">2,300</h4>
          </div>
          <div className="border-t border-blue-gray-50 p-4">
            <p className="block antialiased font-sans text-base leading-relaxed font-normal text-blue-gray-600">
              <strong className="text-green-500">+3%</strong>&nbsp;than last month
            </p>
          </div>
        </div>
        <div className="relative flex flex-col bg-clip-border rounded-xl bg-white text-gray-700 shadow-md">
          <div className="bg-clip-border mx-4 rounded-xl overflow-hidden bg-gradient-to-tr from-green-600 to-green-400 text-white shadow-green-500/40 shadow-lg absolute -mt-4 grid h-16 w-16 place-items-center">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-6 h-6 text-white">
              <path d="M6.25 6.375a4.125 4.125 0 118.25 0 4.125 4.125 0 01-8.25 0zM3.25 19.125a7.125 7.125 0 0114.25 0v.003l-.001.119a.75.75 0 01-.363.63 13.067 13.067 0 01-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 01-.364-.63l-.001-.122zM19.75 7.5a.75.75 0 00-1.5 0v2.25H16a.75.75 0 000 1.5h2.25v2.25a.75.75 0 001.5 0v-2.25H22a.75.75 0 000-1.5h-2.25V7.5z"></path>
            </svg>
          </div>
          <div className="p-4 text-right">
            <p className="block antialiased font-sans text-sm leading-normal font-normal text-blue-gray-600">New Clients</p>
            <h4 className="block antialiased tracking-normal font-sans text-2xl font-semibold leading-snug text-blue-gray-900">3,462</h4>
          </div>
          <div className="border-t border-blue-gray-50 p-4">
            <p className="block antialiased font-sans text-base leading-relaxed font-normal text-blue-gray-600">
              <strong className="text-red-500">-2%</strong>&nbsp;than yesterday
            </p>
          </div>
        </div>
        <div className="relative flex flex-col bg-clip-border rounded-xl bg-white text-gray-700 shadow-md">
          <div className="bg-clip-border mx-4 rounded-xl overflow-hidden bg-gradient-to-tr from-orange-600 to-orange-400 text-white shadow-orange-500/40 shadow-lg absolute -mt-4 grid h-16 w-16 place-items-center">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-6 h-6 text-white">
              <path d="M18.375 2.25c-1.035 0-1.875.84-1.875 1.875v15.75c0 1.035.84 1.875 1.875 1.875h.75c1.035 0 1.875-.84 1.875-1.875V4.125c0-1.036-.84-1.875-1.875-1.875h-.75zM9.75 8.625c0-1.036.84-1.875 1.875-1.875h.75c1.036 0 1.875.84 1.875 1.875v11.25c0 1.035-.84 1.875-1.875 1.875h-.75a1.875 1.875 0 01-1.875-1.875V8.625zM3 13.125c0-1.036.84-1.875 1.875-1.875h.75c1.036 0 1.875.84 1.875 1.875v6.75c0 1.035-.84 1.875-1.875 1.875h-.75A1.875 1.875 0 013 19.875v-6.75z"></path>
            </svg>
          </div>
          <div className="p-4 text-right">
            <p className="block antialiased font-sans text-sm leading-normal font-normal text-blue-gray-600">Sales</p>
            <h4 className="block antialiased tracking-normal font-sans text-2xl font-semibold leading-snug text-blue-gray-900">$103,430</h4>
          </div>
          <div className="border-t border-blue-gray-50 p-4">
            <p className="block antialiased font-sans text-base leading-relaxed font-normal text-blue-gray-600">
              <strong className="text-green-500">+5%</strong>&nbsp;than yesterday
            </p>
          </div>
        </div>
      </div>
      
      <div className="mb-4 grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="relative flex flex-col bg-clip-border rounded-xl bg-white text-gray-700 shadow-md overflow-hidden xl:col-span-2">
          <div className="relative bg-clip-border rounded-xl overflow-hidden bg-transparent text-gray-700 shadow-none m-0 flex items-center justify-between p-6">
            <div>
              <h6 className="block antialiased tracking-normal font-sans text-base font-semibold leading-relaxed text-blue-gray-900 mb-1">Projects</h6>
              <p className="antialiased font-sans text-sm leading-normal flex items-center gap-1 font-normal text-blue-gray-600">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="3" stroke="currentColor" aria-hidden="true" className="h-4 w-4 text-blue-500">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5"></path>
                </svg>
                <strong>30 done</strong> this month
              </p>
            </div>
            <button aria-label="Click me" aria-expanded="false" aria-haspopup="menu" id=":r5:" className="relative middle none font-sans font-medium text-center uppercase transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none w-8 max-w-[32px] h-8 max-h-[32px] rounded-lg text-xs text-blue-gray-500 hover:bg-blue-gray-500/10 active:bg-blue-gray-500/30" type="button">
              <span className="absolute top-1/2 left-1/2 transform -translate-y-1/2 -translate-x-1/2">
                <svg xmlns="http://www.w3.org/2000/svg" fill="currenColor" viewBox="0 0 24 24" stroke-width="3" stroke="currentColor" aria-hidden="true" className="h-6 w-6">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 12.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 18.75a.75.75 0 110-1.5.75.75 0 010 1.5z"></path>
                </svg>
              </span>
            </button>
          </div>
          <div className="p-6 overflow-x-scroll px-0 pt-0 pb-2">
            <table className="w-full min-w-[640px] table-auto">
              <thead>
                <tr>
                  <th className="border-b border-blue-gray-50 py-3 px-6 text-left">
                    <p className="block antialiased font-sans text-[11px] font-medium uppercase text-blue-gray-400">companies</p>
                  </th>
                  <th className="border-b border-blue-gray-50 py-3 px-6 text-left">
                    <p className="block antialiased font-sans text-[11px] font-medium uppercase text-blue-gray-400">budget</p>
                  </th>
                  <th className="border-b border-blue-gray-50 py-3 px-6 text-left">
                    <p className="block antialiased font-sans text-[11px] font-medium uppercase text-blue-gray-400">completion</p>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="py-3 px-5 border-b border-blue-gray-50">
                    <div className="flex items-center gap-4">
                      <p className="block antialiased font-sans text-sm leading-normal text-blue-gray-900 font-bold">Material XD Version</p>
                    </div>
                  </td>
                  
                  <td className="py-3 px-5 border-b border-blue-gray-50">
                    <p className="block antialiased font-sans text-xs font-medium text-blue-gray-600">$14,000</p>
                  </td>
                  <td className="py-3 px-5 border-b border-blue-gray-50">
                    <div className="w-10/12">
                      <p className="antialiased font-sans mb-1 block text-xs font-medium text-blue-gray-600">60%</p>
                      <div className="flex flex-start bg-blue-gray-50 overflow-hidden w-full rounded-sm font-sans text-xs font-medium h-1">
                        <div className="flex justify-center items-center h-full bg-gradient-to-tr from-blue-600 to-blue-400 text-white w-[60%]"></div>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-5 border-b border-blue-gray-50">
                    <div className="flex items-center gap-4">
                      <p className="block antialiased font-sans text-sm leading-normal text-blue-gray-900 font-bold">Add Progress Track</p>
                    </div>
                  </td>
                  <td className="py-3 px-5 border-b border-blue-gray-50">
                    <p className="block antialiased font-sans text-xs font-medium text-blue-gray-600">$3,000</p>
                  </td>
                  <td className="py-3 px-5 border-b border-blue-gray-50">
                    <div className="w-10/12">
                      <p className="antialiased font-sans mb-1 block text-xs font-medium text-blue-gray-600">10%</p>
                      <div className="flex flex-start bg-blue-gray-50 overflow-hidden w-full rounded-sm font-sans text-xs font-medium h-1">
                        <div className="flex justify-center items-center h-full bg-gradient-to-tr from-blue-600 to-blue-400 text-white  w-[10%]"></div>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-5 border-b border-blue-gray-50">
                    <div className="flex items-center gap-4">
                      <p className="block antialiased font-sans text-sm leading-normal text-blue-gray-900 font-bold">Fix Platform Errors</p>
                    </div>
                  </td>
                  <td className="py-3 px-5 border-b border-blue-gray-50">
                    <p className="block antialiased font-sans text-xs font-medium text-blue-gray-600">Not set</p>
                  </td>
                  <td className="py-3 px-5 border-b border-blue-gray-50">
                    <div className="w-10/12">
                      <p className="antialiased font-sans mb-1 block text-xs font-medium text-blue-gray-600">100%</p>
                      <div className="flex flex-start bg-blue-gray-50 overflow-hidden w-full rounded-sm font-sans text-xs font-medium h-1">
                        <div className="flex justify-center items-center h-full bg-gradient-to-tr from-green-600 to-green-400 text-white  w-[100%]"></div>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-5 border-b border-blue-gray-50">
                    <div className="flex items-center gap-4">
                      <p className="block antialiased font-sans text-sm leading-normal text-blue-gray-900 font-bold">Launch our Mobile App</p>
                    </div>
                  </td>
                  <td className="py-3 px-5 border-b border-blue-gray-50">
                    <p className="block antialiased font-sans text-xs font-medium text-blue-gray-600">$20,500</p>
                  </td>
                  <td className="py-3 px-5 border-b border-blue-gray-50">
                    <div className="w-10/12">
                      <p className="antialiased font-sans mb-1 block text-xs font-medium text-blue-gray-600">100%</p>
                      <div className="flex flex-start bg-blue-gray-50 overflow-hidden w-full rounded-sm font-sans text-xs font-medium h-1">
                        <div className="flex justify-center items-center h-full bg-gradient-to-tr from-green-600 to-green-400 text-white  w-[100%]"></div>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-5 border-b border-blue-gray-50">
                    <div className="flex items-center gap-4">
                      <p className="block antialiased font-sans text-sm leading-normal text-blue-gray-900 font-bold">Add the New Pricing Page</p>
                    </div>
                  </td>
                  <td className="py-3 px-5 border-b border-blue-gray-50">
                    <p className="block antialiased font-sans text-xs font-medium text-blue-gray-600">$500</p>
                  </td>
                  <td className="py-3 px-5 border-b border-blue-gray-50">
                    <div className="w-10/12">
                      <p className="antialiased font-sans mb-1 block text-xs font-medium text-blue-gray-600">25%</p>
                      <div className="flex flex-start bg-blue-gray-50 overflow-hidden w-full rounded-sm font-sans text-xs font-medium h-1">
                        <div className="flex justify-center items-center h-full bg-gradient-to-tr from-blue-600 to-blue-400 text-white  w-[25%]"></div>
                      </div>
                    </div>
                  </td>
                </tr>
                
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>
</div> 
<div className="mt-5 relative w-[100vw] overflow-x-auto ">
  <h1 className="text-5xl font-extrabold tracking-tight text-center"></h1>
  <ul className="mt-10 pb-8 px-[4rem] w-full flex overflow-x-auto gap-8 snap-x">
    <li className="snap-center">
        <div className="relative flex-shrink-0 max-w-[95vw] overflow-hidden rounded-3xl">
          <img 
            src="https://wallpapercave.com/wp/wp4676582.jpg" 
            alt="" 
            className="absolute inset-0 w-full h-full object-cover object-bottom" 
          />
          <div className="absolute inset-0 h-full w-full bg-gradient-to-br from-black/75" ></div>
          <div className="relative h-96 w-[768px] p-12 flex flex-col justify-between items-start">
            <div>
              <p className="font-medium text-white">Destinations</p>
              <h2 className="mt-3 w-2/3 text-3xl font-semibold tracking-tight text-white">
                Go to see the best sunsets in the world
              </h2>
            </div>
            <a href="#" className="px-4 py-3 rounded-lg bg-white text-slate-900 text-sm font-medium">
              Browse Destinations
            </a>
          </div>
        </div>
    </li>
     <li className="snap-center">
        <div className="relative flex-shrink-0 max-w-[95vw] overflow-hidden rounded-3xl">
          <img 
            src="https://wallpapercave.com/wp/wp4676582.jpg" 
            alt="" 
            className="absolute inset-0 w-full h-full object-cover object-bottom" 
          />
          <div className="absolute inset-0 h-full w-full bg-gradient-to-br from-black/75" ></div>
          <div className="relative h-96 w-[768px] p-12 flex flex-col justify-between items-start">
            <div>
              <p className="font-medium text-white">Destinations</p>
              <h2 className="mt-3 w-2/3 text-3xl font-semibold tracking-tight text-white">
                Go to see the best sunsets in the world
              </h2>
            </div>
            <a href="#" className="px-4 py-3 rounded-lg bg-white text-slate-900 text-sm font-medium">
              Browse Destinations
            </a>
          </div>
        </div>
    </li>
     <li className="snap-center">
        <div className="relative flex-shrink-0 max-w-[95vw] overflow-hidden rounded-3xl">
          <img 
            src="https://wallpapercave.com/wp/wp4676582.jpg" 
            alt="" 
            className="absolute inset-0 w-full h-full object-cover object-bottom" 
          />
          <div className="absolute inset-0 h-full w-full bg-gradient-to-br from-black/75" ></div>
          <div className="relative h-96 w-[768px] p-12 flex flex-col justify-between items-start">
            <div>
              <p className="font-medium text-white">Destinations</p>
              <h2 className="mt-3 w-2/3 text-3xl font-semibold tracking-tight text-white">
                Go to see the best sunsets in the world
              </h2>
            </div>
            <a href="#" className="px-4 py-3 rounded-lg bg-white text-slate-900 text-sm font-medium">
              Browse Destinations
            </a>
          </div>
        </div>
    </li>
     <li className="snap-center">
        <div className="relative flex-shrink-0 max-w-[95vw] overflow-hidden rounded-3xl">
          <img 
            src="https://wallpapercave.com/wp/wp4676582.jpg" 
            alt="" 
            className="absolute inset-0 w-full h-full object-cover object-bottom" 
          />
          <div className="absolute inset-0 h-full w-full bg-gradient-to-br from-black/75" ></div>
          <div className="relative h-96 w-[768px] p-12 flex flex-col justify-between items-start">
            <div>
              <p className="font-medium text-white">Destinations</p>
              <h2 className="mt-3 w-2/3 text-3xl font-semibold tracking-tight text-white">
                Go to see the best sunsets in the world
              </h2>
            </div>
            <a href="#" className="px-4 py-3 rounded-lg bg-white text-slate-900 text-sm font-medium">
              Browse Destinations
            </a>
          </div>
        </div>
    </li>
     <li className="snap-center">
        <div className="relative flex-shrink-0 max-w-[95vw] overflow-hidden rounded-3xl">
          <img 
            src="https://wallpapercave.com/wp/wp4676582.jpg" 
            alt="" 
            className="absolute inset-0 w-full h-full object-cover object-bottom" 
          />
          <div className="absolute inset-0 h-full w-full bg-gradient-to-br from-black/75" ></div>
          <div className="relative h-96 w-[768px] p-12 flex flex-col justify-between items-start">
            <div>
              <p className="font-medium text-white">Destinations</p>
              <h2 className="mt-3 w-2/3 text-3xl font-semibold tracking-tight text-white">
                Go to see the best sunsets in the world
              </h2>
            </div>
            <a href="#" className="px-4 py-3 rounded-lg bg-white text-slate-900 text-sm font-medium">
              Browse Destinations
            </a>
          </div>
        </div>
    </li>
  </ul>
</div>

    </div>
  )
}

export default TeamsPage