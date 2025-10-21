import { UserProfile } from "@clerk/nextjs";
 
const UserProfilePage = () => (
    <div className="  w-[100vw] overflow-x-hidden ">
      <div className="align-middle items-center justify-center flex flex-col">
      <UserProfile path="/user-profile" routing="path" />
      </div>
    </div>

);
 
export default UserProfilePage;