// src/app/dashboard/layout.tsx
'use client';

import { useRouter } from 'next/navigation';
import { getToken, logoutUser } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import React, { useEffect } from 'react'; // 🛑 FIX: Import useEffect

export default function DashboardLayout({children}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const token = getToken();

  // 🛑 FIX: Use useEffect for client-side redirection
  useEffect(() => {
    if (!token) {
      router.push('/login');
    }
  }, [token, router]);


  // Only render if token exists to prevent flashing content
  if (!token) {
    return null; 
  }

  function handleLogout() {
    logoutUser();
    router.push('/login');
  }

  return (
    // Coffee Theme Background applied here
    <div 
      className="relative flex flex-col items-center min-h-screen 
                 bg-[#2c1b12] text-white overflow-hidden p-6
                 bg-[url('/coffee.jpg')] bg-cover bg-center"
    >
      {/* Dark overlay for depth */}
      <div className="absolute inset-0 bg-black opacity-60 z-0"></div>

      <div className="relative z-10 w-full max-w-7xl">
        <header className="flex justify-between items-center py-4 px-0 mb-8">
          {/* Header Title: Themed Cream Color */}
          <h1 className="text-3xl font-extrabold text-[#fdfcf8]">
            My Coffee Shop Dashboard
          </h1>
          
          {/* Logout Button: Themed Caramel Color */}
          <Button 
            className="bg-[#a5815a] hover:bg-[#8e6b48] text-white
                       font-semibold shadow-md rounded-md transition-colors"
            onClick={handleLogout}
          >
            Log Out
          </Button>
        </header>

        <main className="flex justify-center w-full">
          {children}
        </main>
      </div>
    </div>
  );
}