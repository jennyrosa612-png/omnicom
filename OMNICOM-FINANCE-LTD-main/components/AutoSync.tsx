// // components/AutoSync.tsx
// "use client";

// import { useAuth } from "@clerk/nextjs";
// import { useMutation } from "@tanstack/react-query";
// import { useRouter } from "next/navigation";
// import { useEffect } from "react";
// import { toast } from "sonner";
// import { PuffLoader } from 'react-spinners';
// import { MdCheckCircle, MdCancel } from 'react-icons/md';
// import AutoSignOut from "./autosignout";

// export function AutoSync() {
//   const { signOut } = useAuth();
//   const router = useRouter();

//   const { mutate, isPending, isError , isSuccess } = useMutation({
//     mutationFn: async () => {
//       const response = await fetch("/api/sync", {
//         method: "POST",
//       });
//       if (!response.ok) throw new Error("Sync failed");
//       return response.json();
//     },
//     onSuccess: () => {
//       toast.success("Successfully synced user data");
//       router.push("/");
//     },
//     onError: async () => {
//       toast.error("Failed to sync user data");
//       await signOut();
//       router.push("/sign-in");
//     },
//   });

//   useEffect(() => {
//     mutate();
//   }, [mutate]);

//   return (
    // <div className="flex flex-col items-center justify-center min-h-screen">
    // {isPending && <PuffLoader color="#eab308" size={150} />}
    // {isError && <AutoSignOut />}
    // {isSuccess && <MdCheckCircle className="text-yellow-500" size="150" />}
    // </div>
//   );
// }


"use client";
import { useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import { MdCheckCircle } from "react-icons/md";
import { useRouter } from "next/navigation";
import AutoSignOut from "./autosignout";
import { PuffLoader } from 'react-spinners';

const AutoSync = () => {
  const router = useRouter();
  const ref = typeof window !== 'undefined' ? localStorage.getItem('referralId') || 'noRef' : 'noRef';
  
  const {
    mutateAsync: syncUser,
    isPending,
    isError,
    isSuccess,
  } = useMutation({
    mutationKey: ["sync-user"],
    mutationFn: async () => {
      const response = await fetch(`api/sync?ref=${ref}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Failed to calculate result");
      }

      return response.json();
    },
    onSuccess: () => {
      localStorage.removeItem('referralId');
      router.push("/");
    },
  });

  useEffect(() => {
    syncUser();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
    {isPending && <PuffLoader color="#eab308" size={150} />}
    {isError && <AutoSignOut />}
    {isSuccess && <MdCheckCircle className="text-yellow-500" size="150" />}
    </div>
  );
};

export default AutoSync;
