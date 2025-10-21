'use client'
import ActivitiesComponent from "@/components/ActivityComponent";
import AutoCarousel from "@/components/Carousel";
import Details from "@/components/Details";
import LevelUp from "@/components/how";
import MemberList from "@/components/MemberList";
import NotificationComponent from "@/components/News";
import TaskWithdraw from "@/components/Offer";
import TaskComponent from "@/components/TaskComponent";
import FAQ from "@/components/FAQ";
import RoleCheck from "@/components/rolecheck";
import InvestmentPlans from "@/components/investmentplans";
import Link from "next/link";
import { SignedIn, SignedOut } from "@clerk/nextjs";
import { SyncGuard } from "@/components/SyncGuard";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ReferralProvider, ReferralRewardProvider } from "./ReferralProvider";

function MaintenanceModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 backdrop-blur-sm">
      <div className="relative w-full max-w-sm md:max-w-md mx-auto p-8 rounded-3xl shadow-2xl bg-white/20 border border-white/30 backdrop-blur-lg flex flex-col items-center animate-fadeInUp" style={{ boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)' }}>
        <button
          onClick={onClose}
          className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white/60 hover:bg-white/90 text-gray-700 rounded-full p-2 shadow-md border border-white/40 transition-all duration-200"
          aria-label="Close maintenance notice"
        >
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-x">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        <div className="flex flex-col items-center gap-4 mb-8">
          <div className="animate-bounce bg-gradient-to-tr from-yellow-400 to-amber-600 rounded-full p-4 shadow-lg">
          <svg width="40px" height="40px" viewBox="-4.56 -4.56 33.12 33.12" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="#ffffff" stroke-width="0.00024000000000000003"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path fill-rule="evenodd" clip-rule="evenodd" d="M12.444 1.35396C11.6474 0.955692 10.6814 1.33507 10.3687 2.16892L7.807 9.00001L4 9.00001C2.34315 9.00001 1 10.3432 1 12V20C1 21.6569 2.34315 23 4 23H18.3737C19.7948 23 21.0208 22.003 21.3107 20.6119L22.9773 12.6119C23.3654 10.7489 21.9433 9.00001 20.0404 9.00001H14.8874L15.6259 6.7846C16.2554 4.89615 15.4005 2.8322 13.62 1.94198L12.444 1.35396ZM9.67966 9.70225L12.0463 3.39119L12.7256 3.73083C13.6158 4.17595 14.0433 5.20792 13.7285 6.15215L12.9901 8.36755C12.5584 9.66261 13.5223 11 14.8874 11H20.0404C20.6747 11 21.1487 11.583 21.0194 12.204L20.8535 13H17C16.4477 13 16 13.4477 16 14C16 14.5523 16.4477 15 17 15H20.4369L20.0202 17H17C16.4477 17 16 17.4477 16 18C16 18.5523 16.4477 19 17 19H19.6035L19.3527 20.204C19.2561 20.6677 18.8474 21 18.3737 21H8V10.9907C8.75416 10.9179 9.40973 10.4221 9.67966 9.70225ZM6 11H4C3.44772 11 3 11.4477 3 12V20C3 20.5523 3.44772 21 4 21H6V11Z" fill="#ffffff"></path> </g></svg>
          </div>
          <h2 className="text-2xl font-bold text-white drop-shadow-lg text-center underline">Maintenance Notice</h2>
          <p className="text-white/90 text-center text-base font-medium max-w-xs">
            This application is currently undergoing maintenance.<br />
            If you experience any issue with the application, please reach out to our team.<br />
            Thank you for your patience!
          </p>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const handleWhatsAppClick = () => {
    window.open("https://wa.me/14695659521", "_blank");
  };

  const handleTelegramClick = () => {
    window.open("https://t.me/+18258762452", "_blank");
  };

  const [showMaintenance, setShowMaintenance] = useState(true);

  useEffect(() => {
    // Maintenance modal logic: show once every 4 hours
    if (typeof window !== 'undefined') {
      const lastShown = localStorage.getItem('maintenanceLastShown');
      const shownFlag = localStorage.getItem('maintenanceShown');
      const now = Date.now();
      if (!shownFlag || !lastShown || now - parseInt(lastShown, 10) > 4 * 60 * 60 * 1000) {
        setShowMaintenance(true);
        localStorage.setItem('maintenanceShown', 'true');
        localStorage.setItem('maintenanceLastShown', now.toString());
      } else {
        setShowMaintenance(false);
      }
      // If 4 hours have passed, clear the flag so it can show again next time
      if (shownFlag && lastShown && now - parseInt(lastShown, 10) > 4 * 60 * 60 * 1000) {
        localStorage.removeItem('maintenanceShown');
        localStorage.removeItem('maintenanceLastShown');
      }
    }
  }, []);

  // Store referralId from URL and show toast if detected
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      // Support ?ref=..., ?referral=..., and ?referralId=...
      const referralId = url.searchParams.get('ref') || url.searchParams.get('referral') || url.searchParams.get('referralId');
      console.log('Referral ID from URL:', referralId);
      if (referralId) {
        localStorage.setItem('referral', referralId);
        console.log('Stored referral in localStorage:', referralId);
        toast.success(`Referral detected: ${referralId}`, {
          description: 'Username will be used as referral ID',
          duration: 3000,
        });
        console.log('Toast: Referral ID detected');
      } else {
        // Only show toast for localStorage referral if it hasn't been processed yet
        const storedReferral = localStorage.getItem('referral');
        if (storedReferral) {
          console.log('Referral found in localStorage:', storedReferral);
          // Don't show toast here - let ReferralProvider handle it
        } else {
          console.log('No referral ID found in URL or localStorage');
        }
      }
    }
  }, []);

  return (
    <div className="div">
      {/* {showMaintenance && <MaintenanceModal onClose={() => setShowMaintenance(false)} />} */}
      <SignedIn>
        <SyncGuard>
          <ReferralProvider>
            <ReferralRewardProvider>
              <div className="flex-1 align-middle justify-center  flex flex-col gap-20 items-center w-[100vw] overflow-x-hidden">
                <div className="animate-in flex-1 flex flex-col gap-4 opacity-0 px-3">
                  <div className="flex items-center justify-between px-2 md:px-8 py-4 w-[100vw]  md:w-full gap-4 align-middle ">
                    <div className=" w-[70%]">
                      <NotificationComponent />
                    </div>
                    <div className="w-[30%] gap-4 flex align-middle items-end justify-end">
                      <button
                        onClick={handleWhatsAppClick}
                        className="hover:text-green-600"
                      >
                        <div className="hover:text-green-600 px-1 from-amber-400 to-yellow-700">
                          <svg
                            fill="#ffffff"
                            width="20px"
                            height="20px"
                            viewBox="0 0 1024 1024"
                            xmlns="http://www.w3.org/2000/svg"
                            className="icon"
                          >
                            <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                            <g
                              id="SVGRepo_tracerCarrier"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            ></g>
                            <g id="SVGRepo_iconCarrier">
                              <path d="M512 128c-212.1 0-384 171.9-384 384v360c0 13.3 10.7 24 24 24h184c35.3 0 64-28.7 64-64V624c0-35.3-28.7-64-64-64H200v-48c0-172.3 139.7-312 312-312s312 139.7 312 312v48H688c-35.3 0-64 28.7-64 64v208c0 35.3 28.7 64 64 64h184c13.3 0 24-10.7 24-24V512c0-212.1-171.9-384-384-384zM328 632v192H200V632h128zm496 192H696V632h128v192z"></path>
                            </g>
                          </svg>
                        </div>
                      </button>
                      <button
                        onClick={handleTelegramClick}
                        className="hover:text-blue-600"
                      >
                        <div className="hover:text-blue-600 px-1 from-amber-400 to-yellow-700">
                          <svg
                            width="20px"
                            height="20px"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            stroke="#000000"
                          >
                            <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                            <g
                              id="SVGRepo_tracerCarrier"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            ></g>
                            <g id="SVGRepo_iconCarrier">
                              <path
                                d="M16 9V15M12 11V15M8 13V15M21.0039 12C21.0039 16.9706 16.9745 21 12.0039 21C9.9675 21 3.00463 21 3.00463 21C3.00463 21 4.56382 17.2561 3.93982 16.0008C3.34076 14.7956 3.00391 13.4372 3.00391 12C3.00391 7.02944 7.03334 3 12.0039 3C16.9745 3 21.0039 7.02944 21.0039 12Z"
                                stroke="#eae6e6"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              ></path>
                            </g>
                          </svg>
                        </div>
                      </button>
                    </div>
                  </div>
                  <TaskWithdraw />
                  <Details />
                  <AutoCarousel />
                  <ActivitiesComponent />
                  <InvestmentPlans />
                  <div className="px-6">
                    <FAQ />
                  </div>
                  <RoleCheck />
                  <MemberList />
                </div>
              </div>
            </ReferralRewardProvider>
          </ReferralProvider>
        </SyncGuard>
      </SignedIn>
      <SignedOut>
        {/* Optionally, show a sign-in prompt or redirect here */}
      </SignedOut>
    </div>
  );
}
