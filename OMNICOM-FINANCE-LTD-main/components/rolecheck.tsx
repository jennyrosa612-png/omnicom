// components/SomeComponent.tsx
'use client'
import { useUserRole } from '@/contexts/UserRoleContext';
import Link from 'next/link';
import { toast } from 'sonner';
import { useEffect } from 'react';

export default function RoleCheck() {
  const { userRole } = useUserRole();

  useEffect(() => {
    if (userRole === 'admin') {
      toast.success('Welcome Admin!', {
        description: 'You have access to the admin dashboard',
      });
    }
  }, [userRole]);

  return (
    <div>
      {userRole === 'admin' ? (
        <div className="text-center flex justify-center items-center h-auto w-full ">
<div className="h-[16em] w-[18em] border-2 border-[rgba(75,30,133,0.5)] rounded-[1.5em] bg-gradient-to-br from-[rgba(75,30,133,1)] to-[rgba(75,30,133,0.01)] text-white font-nunito p-[1em] flex justify-center items-left flex-col gap-[0.75em] backdrop-blur-[12px]">
          <div>
            <h1 className="text-[2em] font-medium">Privacy Note</h1>
            <p className="text-[0.85em]">
              Your are an admin, you have access to this button below to view the users dashboard.
            </p>
          </div>
          <Link href="/admin">
            <button className="h-fit w-fit px-[1em] py-[0.25em] border-[1px] rounded-full flex justify-center items-center gap-[0.5em] overflow-hidden group hover:translate-y-[0.125em] duration-200 backdrop-blur-[12px]">
              <p>Dashboard</p>
              <svg
                className="w-6 h-6 group-hover:translate-x-[10%] duration-300"
                stroke="currentColor"
                strokeWidth="1"
                viewBox="0 0 24 24"
                fill="white"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                ></path>
              </svg>
            </button>
          </Link>
        </div>
        </div>
        
      ) : (
        <div></div>
      )}
    </div>
  );
}
