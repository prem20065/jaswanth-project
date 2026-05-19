import type React from 'react';
import Sidebar from './Sidebar';
import TopNavbar from './TopNavbar';
import Chatbot from '../Chatbot';

const CRMLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex h-screen w-full bg-[#030303] overflow-hidden text-gray-100 font-sans relative selection:bg-purple-500/30">
      
      {/* Aurora & Grid Backgrounds */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none opacity-20 z-0"></div>
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-purple-600/20 blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/20 blur-[120px] pointer-events-none z-0"></div>
      
      {/* Dark Premium Sidebar */}
      <Sidebar />
      
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden relative z-10">
        <TopNavbar />
        
        <main className="flex-1 overflow-y-auto overflow-x-hidden relative custom-scrollbar">
          {/* Centered, balanced spacing container */}
          <div className="w-full max-w-[1600px] mx-auto px-6 md:px-10 py-8 flex flex-col gap-8">
            {children}
          </div>
        </main>
      </div>
      
      <Chatbot />
    </div>
  );
};

export default CRMLayout;
