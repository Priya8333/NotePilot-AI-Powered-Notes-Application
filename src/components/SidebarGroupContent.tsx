
"use client";

import { Note } from "@prisma/client";
import {
  SidebarGroupContent as SidebarGroupContentShadCN,
  SidebarMenu,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Search, FileText } from "lucide-react";
import { Input } from "./ui/input";
import { useEffect, useMemo, useState } from "react";
import Fuse from "fuse.js";
import SelectNoteButton from "./SelectNoteButton";
import DeleteNoteButton from "./DeleteNoteButton";

type Props = {
  notes: Note[];
};

function SidebarGroupContent({ notes }: Props) {
  const [searchText, setSearchText] = useState("");
  const [localNotes, setLocalNotes] = useState(notes);

  useEffect(() => {
    setLocalNotes(notes);
  }, [notes]);

  const fuse = useMemo(() => {
    return new Fuse(localNotes, {
      keys: ["text"],
      threshold: 0.4,
    });
  }, [localNotes]);

  const filteredNotes = searchText.trim()
    ? fuse.search(searchText.trim()).map((result) => result.item)
    : localNotes;

  const deleteNoteLocally = (noteId: string) => {
    setLocalNotes((prevNotes) =>
      prevNotes.filter((note) => note.id !== noteId)
    );
  };

  return (
    <SidebarGroupContentShadCN>

      {/* Search */}
      <div className="relative mb-4 px-1">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

        <Input
          className="h-10 rounded-lg border-border/60 bg-muted/50 pl-9 text-sm transition-all placeholder:text-muted-foreground focus-visible:bg-background focus-visible:ring-1"
          placeholder="Search notes..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
      </div>

      {/* Search result count */}
      {searchText.trim() && (
        <p className="mb-2 px-2 text-xs text-muted-foreground">
          {filteredNotes.length}{" "}
          {filteredNotes.length === 1 ? "result" : "results"} found
        </p>
      )}

      {/* Notes list */}
      <SidebarMenu className="gap-1">

        {filteredNotes.length > 0 ? (
          filteredNotes.map((note) => (
            <SidebarMenuItem
              key={note.id}
              className="group/item relative rounded-lg transition-colors hover:bg-accent/70"
            >
              <SelectNoteButton note={note} />

              <div className="absolute right-1 top-1/2 z-10 -translate-y-1/2 opacity-0 transition-opacity group-hover/item:opacity-100 focus-within:opacity-100">
                <DeleteNoteButton
                  noteId={note.id}
                  deleteNoteLocally={deleteNoteLocally}
                />
              </div>
            </SidebarMenuItem>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center px-3 py-8 text-center">
            <div className="mb-3 flex size-10 items-center justify-center rounded-full bg-muted">
              <FileText className="size-5 text-muted-foreground" />
            </div>

            <p className="text-sm font-medium">
              {searchText ? "No matching notes" : "No notes yet"}
            </p>

            <p className="mt-1 text-xs text-muted-foreground">
              {searchText
                ? "Try searching with another keyword."
                : "Your notes will appear here."}
            </p>
          </div>
        )}

      </SidebarMenu>
    </SidebarGroupContentShadCN>
  );
}

export default SidebarGroupContent;
