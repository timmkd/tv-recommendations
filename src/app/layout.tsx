import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/NavBar";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TV Tracker",
  description: "Track your TV shows and get personalized recommendations",
};

// Runs before first paint so the page never flashes the wrong theme. Self-contained: it cannot
// import src/lib/appearance.ts, so the key names ('tv-appearance', 'tv-glass') must match it.
const APPEARANCE_SCRIPT = `(function(){
  function read(k){try{return localStorage.getItem(k);}catch(e){return null;}}
  var mq=null;
  try{mq=window.matchMedia('(prefers-color-scheme: dark)');}catch(e){}
  function apply(){
    var a=read('tv-appearance');
    if(a!=='light'&&a!=='dark')a='system';
    var dark=a==='dark'||(a==='system'&&!!(mq&&mq.matches));
    var r=document.documentElement;
    r.setAttribute('data-mode',dark?'dark':'light');
    if(read('tv-glass')==='1')r.setAttribute('data-glass','');else r.removeAttribute('data-glass');
  }
  apply();
  if(mq){
    var onChange=function(){var a=read('tv-appearance');if(a!=='light'&&a!=='dark')apply();};
    if(mq.addEventListener)mq.addEventListener('change',onChange);else if(mq.addListener)mq.addListener(onChange);
  }
})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: APPEARANCE_SCRIPT }} />
      </head>
      <body
        className={`${geistMono.variable} antialiased`}
      >
        <NavBar />
        {children}
      </body>
    </html>
  );
}
