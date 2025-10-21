import { GeistSans } from "geist/font/sans";
import "./globals.css";
import BottomBar from "@/components/shared/BottomBar";
import ErrorBoundary from './ErrorBoundary';
import NavBar from "@/components/shared/NavBar";
import { Providers } from "./Providers";
import { Toaster } from "@/components/ui/sonner";
import NotificationComponent from "./notifications";
import ProvidersProgressBar from "./progressBarProvider";
import SmartSuppScript from "./smartsupp";



const defaultUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : "http://localhost:3000";

export const metadata = {
  metadataBase: new URL(defaultUrl),
  title: "OMNICOM FINANCE LTD",
  description: " OMNICOM FINANCE  PLATFORM",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={GeistSans.className}>
<SmartSuppScript />
      <body className="">
        <div className="bg-background text-foreground w-[100vw]">
        <Providers>
        <ProvidersProgressBar>
        <main className=" flex flex-col bg-yellow-100 text-black items-center w-[100vw]  overflow-y-auto overflow-x-hidden min-h-screen">
        <div className=" h-[45vh] w-[100vw] bg-cover bg-center curved-edge " style={{ backgroundImage: "url('/images/bg.png')" }}>
        <div className=" static z-50">
      <NavBar />
      </div>
      <div className="h-auto overflow-y-auto mt-[12vh] md:mt-[20vh]">
      <ErrorBoundary>
      <NotificationComponent disabledPaths={[]} />
        <div className="w-full md:w-[100w]">
        {children}
        </div>
      </ErrorBoundary>
      </div>
 <div className=" h-[100px]  " />
 <div className="md:hidden">
<BottomBar />
</div>
</div>
<Toaster expand={true} richColors={true} duration={10000} visibleToasts={4} closeButton />
 
        </main>
      </ProvidersProgressBar>
        </Providers>
        </div>
        
      </body>
    </html>
  );
}
