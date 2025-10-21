import { SignUp } from "@clerk/nextjs";
 
export default function Page() {
  return(
    <div className="w-[100vw]  items-center align-middle flex flex-col justify-center">
   <SignUp afterSignUpUrl="/sync"/>
   </div>
  )
}