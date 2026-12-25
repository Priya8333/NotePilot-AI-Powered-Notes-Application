

"use server";

import { getUser } from "@/auth/server";
import { prisma } from "@/db/prisma";
import { handleError } from "@/lib/utils";
import ai from "@/openai";

// CREATE NOTE
export const createNoteAction = async (noteId: string) => {
  try {
    const user = await getUser();

    if (!user) {
      throw new Error("You must be logged in to create a note");
    }

    await prisma.note.create({
      data: {
        id: noteId,
        authorId: user.id,
        text: "",
      },
    });

    return { errorMessage: null };
  } catch (error) {
    return handleError(error);
  }
};

// UPDATE NOTE
export const updateNoteAction = async (
  noteId: string,
  text: string
) => {
  try {
    const user = await getUser();

    if (!user) {
      throw new Error("You must be logged in to update a note");
    }

    await prisma.note.update({
      where: {
        id: noteId,
        authorId: user.id,
      },
      data: {
        text,
      },
    });

    return { errorMessage: null };
  } catch (error) {
    return handleError(error);
  }
};

// DELETE NOTE
export const deleteNoteAction = async (noteId: string) => {
  try {
    const user = await getUser();

    if (!user) {
      throw new Error("You must be logged in to delete a note");
    }

    await prisma.note.delete({
      where: {
        id: noteId,
        authorId: user.id,
      },
    });

    return { errorMessage: null };
  } catch (error) {
    return handleError(error);
  }
};

// ASK AI ABOUT NOTES
export const askAIAboutNotesAction = async (
  newQuestions: string[],
  responses: string[]
) => {
  try {
    const user = await getUser();

    if (!user) {
      throw new Error("You must be logged in to ask AI questions");
    }

    // Fetch user's notes
    const notes = await prisma.note.findMany({
      where: {
        authorId: user.id,
      },
      orderBy: {
        updatedAt: "desc",
      },
      select: {
        text: true,
      },
    });

    // Check if notes exist
    const formattedNotes = notes
      .map((note) => note.text.trim())
      .filter(Boolean)
      .join("\n\n");

    if (!formattedNotes) {
      return "You don't have any notes yet.";
    }

    // Shorter system prompt
    const systemInstruction = `
You are a helpful AI assistant for a notes application.

Answer questions using the user's saved notes.
Be concise, accurate and helpful.

If information is not available in the notes,
clearly mention that.

Return clean HTML only.
Use <p>, <strong>, <em>, <ul>, <ol>, and <li>.
Do not use Markdown code fences, JavaScript or inline CSS.

USER NOTES:
${formattedNotes}
`;

    // Keep only the latest 6 questions and their responses
    const contents: {
      role: "user" | "model";
      parts: { text: string }[];
    }[] = [];

    const startIndex = Math.max(0, newQuestions.length - 6);

    for (let i = startIndex; i < newQuestions.length; i++) {
      contents.push({
        role: "user",
        parts: [{ text: newQuestions[i] }],
      });

      if (responses[i]) {
        contents.push({
          role: "model",
          parts: [{ text: responses[i] }],
        });
      }
    }

    if (contents.length === 0) {
      return "Please enter a question.";
    }

    // Measure Gemini response time
    const startTime = Date.now();

    console.log("Sending request to Gemini...");

    // Single API request: no long retry loops
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents,
      config: {
        systemInstruction,
        maxOutputTokens: 512,
        temperature: 0.3,
      },
    });

    const endTime = Date.now();

    console.log(
      "Gemini response time:",
      ((endTime - startTime) / 1000).toFixed(2),
      "seconds"
    );

    return response.text || "No response generated.";

  } catch (error) {
    console.error("Gemini AI error:", error);

    const status = Number(
      (error as { status?: number })?.status
    );

    if (status === 503) {
      return "Gemini is temporarily busy. Please try again in a moment.";
    }

    if (status === 429) {
      return "Gemini API request limit reached. Please try again later.";
    }

    return "Unable to get an AI response. Please try again.";
  }
};
