
'use client'
import { useUserRole } from '@/contexts/UserRoleContext';
import Link from 'next/link';
import { toast } from 'sonner';
import { useEffect } from 'react';
import { Sidebar } from './Sidebar';
import { Toaster } from 'sonner';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { userRole } = useUserRole();

  useEffect(() => {
    if (userRole === 'admin') {
      toast.success('Welcome Admin!', {
        description: 'You have access to the admin dashboard',
      });
    }
  }, [userRole]);
  return (
    <div className="flex h-screen">
      {userRole === 'admin' ? (
        <div>
          
          <Sidebar />
      <main className="flex-1 overflow-scroll text-black">
        {children}
      
        <Toaster />
      </main>
        </div>
      ) : (
        <div>You are banned from viewing this page</div>
      )}
    </div>
  );
}


// 'use client'
// import { useUserRole } from '@/contexts/UserRoleContext';
// import Link from 'next/link';
// import { toast } from 'sonner';
// import { useEffect } from 'react';
// import { Sidebar } from './Sidebar';
// import { Toaster } from 'sonner';
// import { NextUIProvider } from '@nextui-org/react';

// export default function AdminLayout({ children }: { children: React.ReactNode }) {
//   const { userRole } = useUserRole();

//   useEffect(() => {
//     if (userRole === 'admin') {
//       toast.success('Welcome Admin!', {
//         description: 'You have access to the admin dashboard',
//       });
//     }
//   }, [userRole]);
//   return (
//     <div className="flex h-screen">
//      <div>
//           <Sidebar />
//       <main className="flex-1 overflow-scroll text-black">
       
//         <NextUIProvider>
//         {children}
//     </NextUIProvider>
      
//         <Toaster />
//       </main>
//         </div>
//     </div>
//   );
// }





