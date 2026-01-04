'use client';

import { MainNav } from '@/components/main-nav';
import { UserNav } from '@/components/user-nav';
import { Logo } from '@/components/logo';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarTrigger,
  SidebarInset,
} from '@/components/ui/sidebar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { LogIn } from 'lucide-react';
import Link from 'next/link';

// A simple hook to check if the user is "logged in"
// In a real app, this would be replaced with actual authentication state
const useUser = () => {
    // For this demo, we'll assume the user is not logged in.
    // To test the logged-in state, you can change this to `true`.
    return { user: null };
};


export default function MainLayout({ children }: { children: React.ReactNode }) {
  const { user } = useUser();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center justify-between p-2">
            <div className="flex items-center gap-2">
                <Logo />
            </div>
          </div>
        </SidebarHeader>
        <SidebarContent className="p-2">
          <ScrollArea>
            <MainNav />
          </ScrollArea>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <div className="flex h-full flex-col">
          <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background px-4 sm:h-16 sm:px-6">
            <SidebarTrigger className="sm:hidden" />
            <div className="flex-1">
              {/* Can add breadcrumbs or page title here */}
            </div>
            {user ? (
              <UserNav />
            ) : (
                <Button asChild>
                    <Link href="/login">
                        <LogIn className="mr-2" /> Login
                    </Link>
                </Button>
            )}
          </header>
          <main className="flex-1 overflow-auto">
            <div className="mx-auto max-w-7xl">
              {children}
            </div>
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
