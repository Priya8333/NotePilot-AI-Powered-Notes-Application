
import { getUser } from "@/auth/server";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
} from "@/components/ui/sidebar";
import { prisma } from "@/db/prisma";
import { Note } from "@prisma/client";
import Link from "next/link";
import { FileText, Plus, Search } from "lucide-react";
import SidebarGroupContent from "./SidebarGroupContent";

async function AppSidebar() {
  const user = await getUser();

  let notes: Note[] = [];

  if (user) {
    notes = await prisma.note.findMany({
      where: {
        authorId: user.id,
      },
      orderBy: {
        updatedAt: "desc",
      },
    });
  }

  return (
    <Sidebar className="border-r bg-background">
      <SidebarContent className="custom-scrollbar px-3 py-4">

        {/* Workspace heading */}
        <SidebarGroup className="p-0">

          <div className="mb-5 flex items-center gap-2 px-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <FileText size={19} />
            </div>

            <div>
              <p className="text-sm font-semibold">My Workspace</p>
              <p className="text-xs text-muted-foreground">
                Your personal notes
              </p>
            </div>
          </div>

          {user ? (
            <>
              {/* New Note */}
              <Link
                href="/"
                className="mb-4 flex items-center gap-2 rounded-lg bg-primary px-3 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                <Plus size={17} />
                New Note
              </Link>

              {/* Notes heading */}
              <SidebarGroupLabel className="mb-2 flex items-center justify-between px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <span>Recent Notes</span>
                <span>{notes.length}</span>
              </SidebarGroupLabel>

              {notes.length > 0 ? (
                <SidebarGroupContent notes={notes} />
              ) : (
                <div className="rounded-lg border border-dashed p-4 text-center">
                  <FileText
                    size={22}
                    className="mx-auto mb-2 text-muted-foreground"
                  />
                  <p className="text-sm font-medium">No notes yet</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Create your first note to get started.
                  </p>
                </div>
              )}
            </>
          ) : (
            <div className="rounded-lg border bg-muted/30 p-4">
              <p className="text-sm text-muted-foreground">
                Please{" "}
                <Link
                  href="/login"
                  className="font-semibold text-primary underline underline-offset-4"
                >
                  login
                </Link>{" "}
                to access your notes.
              </p>
            </div>
          )}

        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

export default AppSidebar;
