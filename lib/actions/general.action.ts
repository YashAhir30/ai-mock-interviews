"use server";

import { generateObject } from "ai";
import { google } from "@ai-sdk/google";

import { db } from "@/firebase/admin";
import { feedbackSchema } from "@/constants";

export async function createFeedback(params: CreateFeedbackParams) {
  const { interviewId, userId, transcript, feedbackId } = params;

  try {
    const formattedTranscript = transcript
      .map(
        (sentence: { role: string; content: string }) =>
          `- ${sentence.role}: ${sentence.content}\n`
      )
      .join("");

    const { object } = await generateObject({
      model: google("gemini-2.0-flash-001"),
      schema: feedbackSchema,
      prompt: `
        You are an AI interviewer analyzing a mock interview. Your task is to evaluate the candidate based on structured categories. Be thorough and detailed in your analysis. Don't be lenient with the candidate. If there are mistakes or areas for improvement, point them out.
        Transcript:
        ${formattedTranscript}

        Please score the candidate from 0 to 100 in the following areas. Do not add categories other than the ones provided:
        - **Communication Skills**: Clarity, articulation, structured responses.
        - **Technical Knowledge**: Understanding of key concepts for the role.
        - **Problem-Solving**: Ability to analyze problems and propose solutions.
        - **Cultural & Role Fit**: Alignment with company values and job role.
        - **Confidence & Clarity**: Confidence in responses, engagement, and clarity.
        `,
      system:
        "You are a professional interviewer analyzing a mock interview. Your task is to evaluate the candidate based on structured categories",
    });

    // Build feedback object but omit undefined values (Firestore rejects undefined)
    const feedback: any = {
      totalScore: object?.totalScore,
      categoryScores: object?.categoryScores,
      strengths: object?.strengths,
      areasForImprovement: object?.areasForImprovement,
      finalAssessment: object?.finalAssessment,
      createdAt: new Date().toISOString(),
    };

    if (interviewId !== undefined && interviewId !== null) {
      feedback.interviewId = interviewId;
    }

    if (userId !== undefined && userId !== null) {
      feedback.userId = userId;
    }

    let feedbackRef;

    if (feedbackId) {
      feedbackRef = db.collection("feedback").doc(feedbackId);
    } else {
      feedbackRef = db.collection("feedback").doc();
    }

    await feedbackRef.set(feedback);

    // Also update the interview document so user's dashboard can show feedback/score
    try {
      if (interviewId) {
        await db.collection("interviews").doc(interviewId).update({
          feedbackId: feedbackRef.id,
          totalScore: object?.totalScore,
          finalized: true,
        });
      }
    } catch (err) {
      // ignore if interview doc doesn't exist or update fails
      console.error("Failed to update interview with feedback:", err);
    }

    return { success: true, feedbackId: feedbackRef.id };
  } catch (error) {
    console.error("Error saving feedback:", error);
    return { success: false };
  }
}

export async function getFeedbackById(id: string): Promise<Feedback | null> {
  try {
    const doc = await db.collection("feedback").doc(id).get();
    if (!doc.exists) return null;
    return { id: doc.id, ...doc.data() } as Feedback;
  } catch (error) {
    console.error("Error fetching feedback by id:", error);
    return null;
  }
}

export async function getInterviewById(id: string): Promise<Interview | null> {
  const interview = await db.collection("interviews").doc(id).get();

  return interview.data() as Interview | null;
}

export async function getFeedbackByInterviewId(
  params: GetFeedbackByInterviewIdParams
): Promise<Feedback | null> {
  const { interviewId, userId } = params;

  const querySnapshot = await db
    .collection("feedback")
    .where("interviewId", "==", interviewId)
    .where("userId", "==", userId)
    .limit(1)
    .get();

  if (querySnapshot.empty) return null;

  const feedbackDoc = querySnapshot.docs[0];
  return { id: feedbackDoc.id, ...feedbackDoc.data() } as Feedback;
}

export async function getLatestInterviews(
  params: GetLatestInterviewsParams
): Promise<Interview[] | null> {
  const { userId, limit = 20 } = params;

  const interviews = await db
    .collection("interviews")
    .orderBy("createdAt", "desc")
    .where("finalized", "==", true)
    .where("userId", "!=", userId)
    .limit(limit)
    .get();

  return interviews.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Interview[];
}

export async function attachFeedbackToInterview(
  interviewId: string,
  feedbackId: string,
  totalScore?: number
) {
  try {
    await db
      .collection("interviews")
      .doc(interviewId)
      .update({
        feedbackId,
        totalScore: totalScore ?? null,
        finalized: true,
      });

    return true;
  } catch (error) {
    console.error("Failed to attach feedbackId to interview:", error);
    return false;
  }
}

export async function getInterviewsByUserId(
  userId: string
): Promise<Interview[] | null> {
  try {
    const interviews = await db
      .collection("interviews")
      .where("userId", "==", userId)
      .orderBy("createdAt", "desc")
      .get();

    return interviews.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Interview[];
  } catch (error: any) {
    if (error.code === 9 && error.message.includes("requires an index")) {
      console.error(
        "Missing Firebase index. Please create the index using the following link:",
        error.details
      );
      // Fallback query without ordering when index is not available
      const interviews = await db
        .collection("interviews")
        .where("userId", "==", userId)
        .get();

      return interviews.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Interview[];
    }
    throw error;
  }
}
