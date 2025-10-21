import React from 'react'
const VipPage = () => {
  return (
    <div className=''>
<div className="bg-[#ecf2f7] flex items-center justify-center  my-2 mx-4 rounded-xl font-nunito text-slate-600">
    <section className=" mx-2 my-4 rounded-2xl">
        <ul
            className="w-full bg-white p-2  rounded-lg gap-3 flex items-start justify-center shadow-[0px_10px_15px_9px_#DDE4F1] flex-col sm:flex-row relative overflow-hidden mb-5">
            <li className="pr-10 overflow-hidden grow">
                <span className="absolute slide-in-top bg-gradient-to-r from-[#e0dd14] to-[#f0ba09] text-white px-10 py-[4px] rounded-br-2xl left-0 top-0 text-sm">Vip 0</span>
            </li>
<div className="flex mt-6 w-full  items-center justify-center bg-gray-100">
    <div className="flex font-sans flex-row align-middle justify-between ">
      <div className=" relative items-start ">
        <img src="https://images.unsplash.com/photo-1699412958387-2fe86d46d394?q=80&w=3329&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" className="inset-0 w-full h-full object-cover rounded-lg" loading="lazy" />
      </div>
      <div className="flex-auto p4 items-end">
        <div className="flex flex-wrap">
          <h1 className="flex-auto text-xl font-semibold text-gray-900">
        Starter
          </h1>
          <div className="text-lg font-semibold text-black-500">
            $0.00
          </div>
        </div>
        <div className="flex items-baseline mt-2 mb-2 pb-2 border-b border-slate-200">
          <div className="flex-row justify-between mx-1 flex text-sm">
          <label>
              <input className="sr-only peer" name="size" type="radio" value="m" checked/>
              <div className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-700 peer-checked:font-semibold peer-checked:bg-slate-900 peer-checked:text-white">
                0
              </div>
            </label>
            <label>
              <input className="sr-only peer" name="size" type="radio" value="xs" />
              <div className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-700 peer-checked:font-semibold peer-checked:bg-slate-900 peer-checked:text-white">
                V1
              </div>
            </label>
            <label>
              <input className="sr-only peer" name="size" type="radio" value="s" />
              <div className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-700 peer-checked:font-semibold peer-checked:bg-slate-900 peer-checked:text-white">
                V3
              </div>
            </label>
            <label>
              <input className="sr-only peer" name="size" type="radio" value="l" />
              <div className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-700 peer-checked:font-semibold peer-checked:bg-slate-900 peer-checked:text-white">
                V4
              </div>
            </label>
            <label>
              <input className="sr-only peer" name="size" type="radio" value="xl" />
              <div className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-700 peer-checked:font-semibold peer-checked:bg-slate-900 peer-checked:text-white">
                XL
              </div>
            </label>
          </div>
        </div>
        <div className="flex flex-col space-x-2 mb-2 text-sm font-medium bg-slate-200 rounded-2xl">
          <div className="flex-row justify-between items-start align-middle flex space-x-2">
            <p className="text-black">
              Daily tasks
            </p>
            <p className="text-gray-900">
              1
            </p>
          </div>
          <div className="flex-row justify-between items-start align-middle flex space-x-2">
            <p className="text-black">
              Simple profit
            </p>
            <p className="text-green-900">
              0.5
            </p>
          </div>
          <div className="flex-row justify-between items-start align-middle flex space-x-2">
            <p className="text-black">
              Daily profit
            </p>
            <p className="text-gray-900">
              0.5 USD
            </p>
          </div>
          <div className="flex-row justify-between items-start align-middle flex space-x-2">
            <p className="text-black">
              Total profit
            </p>
            <p className="text-gray-900">
              50 USD
            </p>
          </div>
          <div className="flex-row justify-between items-start align-middle flex space-x-2">
            <p className="text-black">
              Daily referral
            </p>
            <p className="text-gray-900">
              1
            </p>
          </div>
          <div className="flex-row justify-between items-start align-middle flex space-x-2">
            <p className="text-black">
              Start time 
            </p>
            <p className="text-gray-900">
             Sign up
            </p>
          </div>
          <div className="flex-row justify-between items-start align-middle flex space-x-2">
            <p className="text-black">
             Withdrawal
            </p>
            <p className="text-green-900">
             Weekly
            </p>
          </div>
        </div>
        
        <button className="w-full mx-4 bg-slate-800 no-underline group cursor-pointer relative shadow-2xl shadow-zinc-900 rounded-full p-px text-xs font-semibold leading-6  text-white inline-block">
  <span className="absolute inset-0 overflow-hidden rounded-full">
    <span className="absolute inset-0 rounded-full bg-[image:radial-gradient(75%_100%_at_50%_0%,rgba(56,189,248,0.6)_0%,rgba(56,189,248,0)_75%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
  </span>
  <div className="relative flex space-x-2 items-center z-10 rounded-full bg-zinc-950 py-0.5 px-4 ring-1 ring-white/10 ">
    <span>
     Unlocked
    </span>
    <svg
      fill="none"
      height="16"
      viewBox="0 0 24 24"
      width="16"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M10.75 8.75L14.25 12L10.75 15.25"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  </div>
  <span className="absolute -bottom-0 left-[1.125rem] h-px w-[calc(100%-2.25rem)] bg-gradient-to-r from-emerald-400/0 via-emerald-400/90 to-emerald-400/0 transition-opacity duration-500 group-hover:opacity-40" />
</button>
      </div>
    </div>
  </div>
        </ul>
    </section>
</div>
    </div>
  )
}

export default VipPage