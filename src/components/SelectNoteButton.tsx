
"use client";

import useNote from "@/hooks/useNote";
import { Note } from "@prisma/client";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { SidebarMenuButton } from "./ui/sidebar";
import Link from "next/link";
import { FileText } from "lucide-react";

type Props = {
  note: Note;
};

function SelectNoteButton({ note }: Props) {
  const noteId = useSearchParams().get("noteId") || "";

  const { noteText: selectedNoteText } = useNote();

  const [shouldUseGlobalNoteText, setShouldUseGlobalNoteText] =
    useState(false);

  const [localNoteText, setLocalNoteText] = useState(note.text);

  useEffect(() => {
    setShouldUseGlobalNoteText(noteId === note.id);
  }, [noteId, note.id]);

  useEffect(() => {
    if (shouldUseGlobalNoteText) {
      setLocalNoteText(selectedNoteText);
    }
  }, [selectedNoteText, shouldUseGlobalNoteText]);

  const blankNoteText = "Empty note";

  let noteText = localNoteText || blankNoteText;

  if (shouldUseGlobalNoteText) {
    noteText = selectedNoteText || blankNoteText;
  }

  const isActive = note.id === noteId;

  return (
    <SidebarMenuButton
      asChild
      isActive={isActive}
      className={`
        group/note h-auto min-h-16 items-start gap-2 rounded-lg
        px-3 py-2.5 transition-all duration-200
        hover:bg-accent/70
        ${isActive ? "bg-accent text-accent-foreground shadow-sm" : ""}
      `}
    >
      <Link
        href={`/?noteId=${note.id}`}
        className="flex w-full items-start gap-2.5"
      >
        {/* Note icon */}
        <div
          className={`
            mt-0.5 flex size-8 shrink-0 items-center justify-center
            rounded-md transition-colors
            ${isActive
              ? "bg-primary/10 text-primary"
              : "bg-muted text-muted-foreground"
            }
          `}
        >
          <FileText size={16} />
        </div>

        {/* Note information */}
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <p className="line-clamp-2 w-full break-words text-sm font-medium leading-5">
            {noteText}
          </p>

          <p className="text-xs text-muted-foreground">
            {note.updatedAt.toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </p>
        </div>
      </Link>
    </SidebarMenuButton>
  );
}

export default SelectNoteButton;
