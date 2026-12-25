
"use client";

import { useSearchParams } from "next/navigation";
import { Textarea } from "./ui/textarea";
import { ChangeEvent, useEffect, useRef, useState } from "react";
import useNote from "@/hooks/useNote";
import { updateNoteAction } from "@/actions/notes";
import {
  Check,
  Cloud,
  Loader2,
  Scissors,
  Copy,
  ClipboardPaste,
} from "lucide-react";

type Props = {
  noteId: string;
  startingNoteText: string;
};

function NoteTextInput({ noteId, startingNoteText }: Props) {
  const noteIdParam = useSearchParams().get("noteId") || "";
  const { noteText, setNoteText } = useNote();

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const updateTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const selectionRef = useRef({
    start: 0,
    end: 0,
  });

  const [saveStatus, setSaveStatus] = useState<
    "saved" | "saving" | "unsaved"
  >("saved");

  // Load the selected note
  useEffect(() => {
    if (noteIdParam === noteId) {
      setNoteText(startingNoteText);
      setSaveStatus("saved");
    }
  }, [startingNoteText, noteIdParam, noteId, setNoteText]);

  // Clear pending timer when component unmounts
  useEffect(() => {
    return () => {
      if (updateTimeout.current) {
        clearTimeout(updateTimeout.current);
      }
    };
  }, []);

  // Auto-save note
  const scheduleSave = (text: string) => {
    if (!noteId) return;

    if (updateTimeout.current) {
      clearTimeout(updateTimeout.current);
    }

    setSaveStatus("unsaved");

    updateTimeout.current = setTimeout(async () => {
      setSaveStatus("saving");

      try {
        await updateNoteAction(noteId, text);
        setSaveStatus("saved");
      } catch (error) {
        console.error("Failed to save note:", error);
        setSaveStatus("unsaved");
      }
    }, 1500);
  };

  // Handle typing
  const handleUpdateNote = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value;

    selectionRef.current = {
      start: e.target.selectionStart,
      end: e.target.selectionEnd,
    };

    setNoteText(text);
    scheduleSave(text);
  };

  // Remember cursor/selection position
  const rememberSelection = () => {
    const textarea = textareaRef.current;

    if (!textarea) return;

    selectionRef.current = {
      start: textarea.selectionStart,
      end: textarea.selectionEnd,
    };
  };

  // Restore cursor/selection after toolbar action
  const restoreSelection = (start: number, end: number) => {
    requestAnimationFrame(() => {
      const textarea = textareaRef.current;

      if (!textarea) return;

      textarea.focus();
      textarea.setSelectionRange(start, end);

      selectionRef.current = { start, end };
    });
  };

  // COPY: selected text OR entire note
  const handleCopy = async () => {
    const textarea = textareaRef.current;

    if (!textarea) return;

    const { start, end } = selectionRef.current;

    const copyStart = start === end ? 0 : start;
    const copyEnd = start === end ? textarea.value.length : end;

    const textToCopy = textarea.value.substring(copyStart, copyEnd);

    try {
      await navigator.clipboard.writeText(textToCopy);
      restoreSelection(copyStart, copyEnd);
    } catch (error) {
      console.error("Copy failed:", error);
      alert("Copy failed. Please allow clipboard permission.");
      restoreSelection(start, end);
    }
  };

  // CUT: selected text OR entire note
  const handleCut = async () => {
    const textarea = textareaRef.current;

    if (!textarea) return;

    const { start, end } = selectionRef.current;

    const cutStart = start === end ? 0 : start;
    const cutEnd = start === end ? textarea.value.length : end;

    const textToCut = textarea.value.substring(cutStart, cutEnd);

    try {
      await navigator.clipboard.writeText(textToCut);

      const updatedText =
        textarea.value.substring(0, cutStart) +
        textarea.value.substring(cutEnd);

      setNoteText(updatedText);
      scheduleSave(updatedText);

      selectionRef.current = {
        start: cutStart,
        end: cutStart,
      };

      restoreSelection(cutStart, cutStart);
    } catch (error) {
      console.error("Cut failed:", error);
      alert("Cut failed. Please allow clipboard permission.");
      restoreSelection(start, end);
    }
  };

  // PASTE: insert at cursor or replace selected text
  const handlePaste = async () => {
    const textarea = textareaRef.current;

    if (!textarea) return;

    const { start, end } = selectionRef.current;

    try {
      const pastedText = await navigator.clipboard.readText();

      const updatedText =
        textarea.value.substring(0, start) +
        pastedText +
        textarea.value.substring(end);

      const newPosition = start + pastedText.length;

      setNoteText(updatedText);
      scheduleSave(updatedText);

      selectionRef.current = {
        start: newPosition,
        end: newPosition,
      };

      restoreSelection(newPosition, newPosition);
    } catch (error) {
      console.error("Paste failed:", error);
      alert(
        "Paste failed. Please allow clipboard permission or use Ctrl + V."
      );
      restoreSelection(start, end);
    }
  };

  return (
    <div className="flex h-full w-full max-w-4xl flex-col overflow-hidden rounded-xl border bg-card shadow-sm">
      {/* Editor Header */}
      <div className="flex items-center justify-between border-b px-4 py-3">
        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <Cloud size={16} />
          Note Editor
        </div>

        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          {saveStatus === "saving" ? (
            <>
              <Loader2 size={14} className="animate-spin" />
              Saving...
            </>
          ) : saveStatus === "saved" ? (
            <>
              <Check size={14} className="text-green-500" />
              All changes saved
            </>
          ) : (
            <>
              <Cloud size={14} />
              Unsaved changes
            </>
          )}
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-1 border-b bg-muted/30 px-3 py-2">
        <button
          type="button"
          onMouseDown={(e) => {
            rememberSelection();
            e.preventDefault();
          }}
          onClick={handleCut}
          title="Cut"
          aria-label="Cut"
          className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
        >
          <Scissors size={17} />
        </button>

        <button
          type="button"
          onMouseDown={(e) => {
            rememberSelection();
            e.preventDefault();
          }}
          onClick={handleCopy}
          title="Copy"
          aria-label="Copy"
          className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
        >
          <Copy size={17} />
        </button>

        <button
          type="button"
          onMouseDown={(e) => {
            rememberSelection();
            e.preventDefault();
          }}
          onClick={handlePaste}
          title="Paste"
          aria-label="Paste"
          className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
        >
          <ClipboardPaste size={17} />
        </button>

        <div className="mx-2 h-5 w-px bg-border" />

        <span className="text-xs text-muted-foreground">
          Cut · Copy · Paste
        </span>
      </div>

      {/* Note Textarea */}
      <Textarea
        ref={textareaRef}
        value={noteIdParam === noteId ? noteText : startingNoteText}
        onChange={handleUpdateNote}
        onSelect={rememberSelection}
        onClick={rememberSelection}
        onKeyUp={rememberSelection}
        placeholder="Start writing your thoughts..."
        className="custom-scrollbar min-h-0 flex-1 resize-none rounded-none border-0 bg-transparent p-6 text-base leading-8 shadow-none placeholder:text-muted-foreground/60 focus-visible:ring-0 focus-visible:ring-offset-0 sm:p-8"
      />

      {/* Footer */}
      <div className="flex items-center justify-between border-t px-4 py-2.5 text-xs text-muted-foreground">
        <span>Take your time. Your ideas matter.</span>
        <span>{noteText.length} characters</span>
      </div>
    </div>
  );
}

export default NoteTextInput;
