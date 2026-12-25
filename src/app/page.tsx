

import { getUser } from "@/auth/server";
import AskAIButton from "@/components/AskAIButton";
import NewNoteButton from "@/components/NewNoteButton";
import NoteTextInput from "@/components/NoteTextInput";
import HomeToast from "@/components/HomeToast";
import { prisma } from "@/db/prisma";

type Props = {
  searchParams: Promise<{
    [key: string]: string | string[] | undefined;
  }>;
};

async function HomePage({ searchParams }: Props) {
  const noteIdParam = (await searchParams).noteId;
  const user = await getUser();

  const noteId = Array.isArray(noteIdParam)
    ? noteIdParam[0]
    : noteIdParam || "";

  const note = user && noteId
    ? await prisma.note.findFirst({
        where: {
          id: noteId,
          authorId: user.id,
        },
      })
    : null;

  return (
    <main className="flex h-full min-h-0 w-full flex-col items-center px-3 py-6 sm:px-6 sm:py-8">
      <div className="flex w-full max-w-4xl flex-1 flex-col gap-5">

        {/* Action buttons */}
        <div className="flex justify-end gap-2 border-b pb-4">
          <AskAIButton user={user} />
          <NewNoteButton user={user} />
        </div>

        {/* Note editor */}
        <div className="flex min-h-[400px] flex-1 flex-col">
          <NoteTextInput
            noteId={noteId}
            startingNoteText={note?.text || ""}
          />
        </div>

      </div>

      <HomeToast />
    </main>
  );
}

export default HomePage;
