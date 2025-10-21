"use client"
import React, { useState, useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { Avatar } from "@nextui-org/react";
import { User, Link } from "@nextui-org/react";
import Loading from "@/app/loading";
import { useCopyToClipboard } from "usehooks-ts";
import { FacebookShareButton, TwitterShareButton, WhatsappShareButton, TelegramShareButton } from "react-share";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useReferrals } from "@/hooks/useReferrals";

const Referral = () => {
  const { isLoaded, isSignedIn, user } = useUser();
  const [referralCode, setReferralCode] = useState("");
  const [isCopied, setIsCopied] = useState(false);
  const [showSharePopup, setShowSharePopup] = useState(false);
  const [_, copy] = useCopyToClipboard();
  const [bottomSheetOpen, setBottomSheetOpen] = useState(false);
  const [search, setSearch] = useState("");

  // Use TanStack Query hook for referral data
  const { data: referralData, isLoading, error, refetch } = useReferrals();

  useEffect(() => {
    if (user) {
      const referralCode = user.username || `${user.firstName || ''}${user.lastName || ''}`.trim() || user.id;
      setReferralCode(referralCode);
    }
  }, [user]);

  const handleCopy = (text: string) => {
    copy(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleCopy2 = (text: string) => {
    copy(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleShareClick = () => {
    setShowSharePopup(true);
  };

  const handleShareClose = () => {
    setShowSharePopup(false);
  };

  if (!user || isLoading) {
    return (
      <div>
        <Loading />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen p-4 flex items-center justify-center">
        <div className="text-red-500 text-center">
          <p>Error loading referral data</p>
          <Button onClick={() => refetch()} className="mt-2">
            Retry
          </Button>
        </div>
      </div>
    );
  }

  const invitationLink = `https://omnicomfinance.ltd/?referral=${referralCode}`;

  // Filtered referrals for search - use actual data from API
  const referrals = referralData?.referrals || [];
  const filteredReferrals = referrals.filter(ref => {
    const name = ref.username || ref.firstName || ref.email || "";
    return name.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className=" min-h-screen p-4">
      <div className="flex justify-between items-center text-white">
      <Link href="/account" >
        <svg
          className="text-2xl cursor-pointer"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m12 19-7-7 7-7" />
          <path d="M19 12H5" />
        </svg>
        </Link>
        <Button className="bg-yellow-500 text-white text-underline">Activity Rules</Button>
      </div>
      <div className="flex bg-slate-900 border border-white text-white items-center justify-between  p-4 rounded-md shadow mt-4">
        <div className="flex items-center space-x-3">
        <img
  src={user ? user.imageUrl : "/images/omnicom.png"}
  alt="OMNICOM FINANCE LTD"
  className="rounded-full h-12 w-12 border border-yellow-500"
/>
          <span className="font-bold text-yellow-600 text-lg">
            {user && user.username
              ? user.username.charAt(0).toUpperCase() + user.username.slice(1)
              : user && user.firstName
              ? user.firstName.charAt(0).toUpperCase() + user.firstName.slice(1)
              : "FX User"}
          </span>
        </div>
        <Link href="/dashboard/wallet/notification">
          <svg
            className="text-yellow-500"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
            <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
          </svg>
        </Link>
      </div>
      <div className=" bg-slate-900 border border-white text-white p-4 rounded-md shadow mt-4">
        <div className="flex justify-between">
          <h2 className="text-lg text-yellow-600 font-bold">Referral History</h2>
          <Button className="text-slate-200">View Details</Button>
        </div>
        <div className="flex justify-between items-center mt-4">
          <div>
            <div className="text-sm text-gray-200">Referral Amount:</div>
            <div className="text-lg font-bold text-yellow-600 ">$ {referralData?.referralBalance || 0}</div>
          </div>
          <Button className="bg-yellow-500 hover:bg-yellow-700 text-white" onClick={() => setBottomSheetOpen(true)}>
            View
          </Button>
        </div>
        <div className="flex justify-between items-center border-t mt-4 pt-4">
          <div>
            <div className="text-sm text-gray-200">Referred Sum:</div>
            <div className="text-lg font-bold text-yellow-600 "> {referralData?.referralCount || 0}</div>
          </div>
          <div className="border-l pl-4">
            <div className="text-sm text-gray-200">Used Referrals:</div>
            <div className="text-lg font-bold text-yellow-600 ">{referralData?.usedReferrals || 0}</div>
          </div>
        </div>
      </div>
      <div className=" bg-slate-900 border border-white text-white p-4 rounded-md shadow mt-4">
        <div className="flex justify-between">
          <h2 className="text-lg font-bold text-yellow-600 ">My Referral Details</h2>
          <h2 className="text-lg font-bold text-white underline">Copy</h2>
        </div>
        <div className="flex justify-between items-center mt-4">
          <div>
            <div className="text-sm text-gray-200 font-bold">My Referral ID</div>
            <div className="text-[12px] flex text-yellow-600  flex-wrap">{referralCode}</div>
          </div>
          <div className="flex space-x-2" onClick={() => handleCopy(referralCode)}>
            <svg
              className={`text-yellow-500 ${isCopied ? 'hidden' : ''}`}
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
</svg>
<svg
className={`text-green-500 ${isCopied ? '' : 'hidden'}`}
xmlns="http://www.w3.org/2000/svg"
width="24"
height="24"
viewBox="0 0 24 24"
fill="none"
stroke="currentColor"
strokeWidth="2"
strokeLinecap="round"
strokeLinejoin="round"
>
<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
<polyline points="22 4 12 14.01 9 11.01" />
</svg>
</div>
</div>
<div className="flex justify-between items-center border-t mt-4 pt-4">
<div>
<div className="text-sm text-gray-200 font-bold">Invitation Link</div>
<div className="text-[10px] flex text-yellow-600  flex-wrap">{invitationLink}</div>
</div>
<div className="flex space-x-2" onClick={() => handleCopy2(invitationLink)}>
<svg
className={`text-yellow-500 ${isCopied ? 'hidden' : ''}`}
xmlns="http://www.w3.org/2000/svg"
width="24"
height="24"
viewBox="0 0 24 24"
fill="none"
stroke="currentColor"
strokeWidth="2"
strokeLinecap="round"
strokeLinejoin="round"
>
<rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
</svg>
<svg
className={`text-green-500 ${isCopied ? '' : 'hidden'}`}
xmlns="http://www.w3.org/2000/svg"
width="24"
height="24"
viewBox="0 0 24 24"
fill="none"
stroke="currentColor"
strokeWidth="2"
strokeLinecap="round"
strokeLinejoin="round"
>
<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
<polyline points="22 4 12 14.01 9 11.01" />
</svg>
</div>
</div>
<Button className="bg-yellow-500 hover:bg-yellow-700 text-white w-full mt-4" onClick={handleShareClick}>
Share Invitations
</Button>
{showSharePopup && (
<div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
<div className="bg-black border border-slate-200 p-4 rounded-md shadow">
<h2 className="text-lg font-bold text-white mb-4">Share Invitation Link</h2>
<div className="flex space-x-4">
<FacebookShareButton url={invitationLink}>
<svg
className="text-yellow-500"
xmlns="http://www.w3.org/2000/svg"
width="24"
height="24"
viewBox="0 0 24 24"
fill="none"
stroke="currentColor"
strokeWidth="2"
strokeLinecap="round"
strokeLinejoin="round"
>
<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
</svg>
</FacebookShareButton>
<TwitterShareButton url={invitationLink}>
<svg
className="text-yellow-400"
xmlns="http://www.w3.org/2000/svg"
width="24"
height="24"
viewBox="0 0 24 24"
fill="none"
stroke="currentColor"
strokeWidth="2"
strokeLinecap="round"
strokeLinejoin="round"
>
<path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
</svg>
</TwitterShareButton>
<WhatsappShareButton url={invitationLink}>
<svg
className="text-yellow-500"
xmlns="http://www.w3.org/2000/svg"
width="24"
height="24"
viewBox="0 0 24 24"
fill="none"
stroke="currentColor"
strokeWidth="2"
strokeLinecap="round"
strokeLinejoin="round"
>
<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
</svg>
</WhatsappShareButton>
<TelegramShareButton url={invitationLink}>
<svg
className="text-yellow-500"
xmlns="http://www.w3.org/2000/svg"
width="24"
height="24"
viewBox="0 0 24 24"
fill="none"
stroke="currentColor"
strokeWidth="2"
strokeLinecap="round"
strokeLinejoin="round"
>
<path d="M21.198 2.433a2.242 2.242 0 0 0-1.022.215l-8.609 3.33c-2.068.8-4.133 1.598-5.724 2.21a405.15 405.15 0 0 1-2.849 1.09c-.42.147-.99.332-1.473.901-.728.968.193 1.798.919 2.286 1.61.516 3.275 1.009 4.654 1.472.509 1.793.997 3.592 1.48 5.388.16.36.506.494.864.498l-.002.018s.281.028.555-.038a2.1 2.1 0 0 0 .933-.517c.345-.324 1.28-1.244 1.811-1.764l3.999 2.952.032.018s.442.311 1.09.355c.324.022.75-.04 1.116-.308.37-.27.613-.702.728-1.196.342-1.492 2.61-12.285 2.997-14.072l-.01.042c.27-1.006.17-1.928-.455-2.474a1.654 1.654 0 0 0-1.034-.407z" />
</svg>
</TelegramShareButton>
</div>
<Button className="bg-yellow-500 hover:bg-yellow-700 w-full text-black mt-4" onClick={handleShareClose}>
Close
</Button>
</div>
</div>
)}
<Sheet open={bottomSheetOpen} onOpenChange={setBottomSheetOpen}>
  <SheetContent className="max-w-lg w-full bg-slate-900 border-t border-yellow-500 rounded-t-2xl p-6 text-white">
    <div className="flex justify-between items-center mb-4">
      <h2 className="text-lg font-bold text-yellow-500">Referred Users</h2>
      <Button variant="ghost" onClick={() => setBottomSheetOpen(false)}>Close</Button>
    </div>
    <Input
      placeholder="Search referrals..."
      value={search}
      onChange={e => setSearch(e.target.value)}
      className="mb-4 bg-slate-800 border border-yellow-500 text-white"
    />
    <div className="space-y-3 max-h-80 overflow-y-auto">
      {filteredReferrals.length === 0 && (
        <div className="text-gray-400 text-center">No referrals found.</div>
      )}
      {filteredReferrals.map((ref, idx) => (
        <div key={ref.id || idx} className="flex items-center justify-between bg-slate-800 rounded-lg p-3 border border-slate-700">
          <div className="flex items-center gap-3">
            <img
              src={ref.profileImageUrl || "/images/omnicom.png"}
              alt={ref.username || ref.email || "User"}
              className="rounded-full h-8 w-8 border border-yellow-500"
            />
            <div>
              <div className="font-semibold text-yellow-400">{ref.username || ref.firstName || ref.email || "User"}</div>
              <div className="text-xs text-gray-400">{ref.email}</div>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className={`text-xs px-2 py-1 rounded ${ref.used ? "bg-green-700 text-green-300" : "bg-gray-700 text-gray-300"}`}>
              {ref.used ? "Referral Used" : "Not Used"}
            </span>
            <span className={`text-xs px-2 py-1 rounded ${ref.hasDeposited ? "bg-blue-700 text-blue-300" : "bg-gray-700 text-gray-300"}`}>
              {ref.hasDeposited ? "Deposited" : "No Deposit"}
            </span>
          </div>
        </div>
      ))}
    </div>
  </SheetContent>
  <SheetTrigger asChild />
</Sheet>
</div>
</div>
);
};

export default Referral;
