
import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";
import DarkModeToggle from "./DarkModeToggle";
import LogOutButton from "./LogOutButton";
import { getUser } from "@/auth/server";
import { SidebarTrigger } from "./ui/sidebar";

async function Header() {
  const user = await getUser();

  return (
    <header className="sticky top-0 z-50 flex h-20 w-full items-center justify-between border-b bg-background/95 px-3 backdrop-blur supports-[backdrop-filter]:bg-background/80 sm:px-6">

      {/* Left section: Sidebar + Logo */}
      <div className="flex items-center gap-3 sm:gap-4">

        <SidebarTrigger className="shrink-0" />

        <Link
          href="/"
          className="flex items-center gap-2.5"
        >
          <Image
            src="/pn.jpg"
            height={48}
            width={48}
            alt="NotePilot logo"
            priority
            className="rounded-full object-cover"
          />

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            NotePilot
          </h1>
        </Link>

      </div>

      {/* Right section: Authentication + Theme */}
      <div className="flex items-center gap-2 sm:gap-3">

        {user ? (
          <LogOutButton />
        ) : (
          <>
            <Button
              asChild
              size="sm"
              className="hidden sm:inline-flex"
            >
              <Link href="/sign-up">
                Sign Up
              </Link>
            </Button>

            <Button
              asChild
              size="sm"
              variant="outline"
            >
              <Link href="/login">
                Login
              </Link>
            </Button>
          </>
        )}

        <DarkModeToggle />

      </div>
    </header>
  );
}

export default Header;
