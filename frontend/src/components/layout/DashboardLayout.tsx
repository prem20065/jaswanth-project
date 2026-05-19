import type React from 'react';
import Sidebar from './Sidebar';
import TopNavbar from './TopNavbar';
import Chatbot from '../Chatbot';

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex h-screen w-full bg-[#07070a] overflow-hidden text-gray-100 font-sans relative selection:bg-[#6366f1]/30">
      
      {/* Aurora & Grid Backgrounds */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#8080800b_1px,transparent_1px),linear-gradient(to_bottom,#8080800b_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none opacity-20 z-0" />
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[#6366f1]/10 blur-[130px] pointer-events-none z-0" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[#00d4aa]/5 blur-[130px] pointer-events-none z-0" />
      
      {/* Sidebar */}
      <Sidebar />
      
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden relative z-10">
        {/* Top Navbar */}
        <TopNavbar />
        
        {/* Scrollable container */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden relative custom-scrollbar">
          <div className="w-full max-w-[1400px] mx-auto px-6 md:px-10 py-8 flex flex-col gap-8">
            {children}
          </div>
        </main>
      </div>

      {/* Floating Chatbot */}
      <Chatbot />
    </div>
  );
};

export default DashboardLayout;
