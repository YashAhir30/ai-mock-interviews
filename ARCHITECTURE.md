# Prepwise - System Architecture & Workflows

## 🏗️ Complete System Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         CLIENT SIDE (Browser)                           │
│                                                                          │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │                     Next.js Frontend (React)                      │  │
│  │                                                                   │  │
│  │  Pages:                      Components:                        │  │
│  │  • /              (home)     • Agent.tsx (voice chat)           │  │
│  │  • /sign-up       (auth)     • AuthForm.tsx (login/signup)     │  │
│  │  • /sign-in       (auth)     • InterviewCard.tsx              │  │
│  │  • /interview     (generate) • Dashboard components           │  │
│  │  • /interview/[id] (play)    • UI components (shadcn/ui)      │  │
│  │  • /feedback       (results) • Charts (react-chartjs-2)       │  │
│  └──────────────────────────────────────────────────────────────────┘  │
│                                  ↓                                       │
│         ┌─────────────────────────────────────────────┐                 │
│         │ External Services Called from Client         │                 │
│         │                                              │                 │
│         │ • Firebase Client SDK (Auth)                │                 │
│         │ • Vapi Web SDK (Voice Integration)          │                 │
│         │ • Deepgram (Transcription via Vapi)         │                 │
│         │ • 11Labs (TTS via Vapi)                     │                 │
│         └─────────────────────────────────────────────┘                 │
└─────────────────────────────────────────────────────────────────────────┘
                                 ↓
        ┌────────────────────────────────────────────────────┐
        │      COMMUNICATION LAYER (HTTP/WebSocket)           │
        │                                                     │
        │  • REST API calls (form submission)                │
        │  • Server Actions (auth, DB operations)            │
        │  • WebSocket (Vapi voice streaming)                │
        └────────────────────────────────────────────────────┘
                                 ↓
┌─────────────────────────────────────────────────────────────────────────┐
│                         SERVER SIDE (Next.js)                            │
│                                                                          │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │                 Server Actions & API Routes                       │  │
│  │                                                                   │  │
│  │  Auth Actions (lib/actions/auth.action.ts):                     │  │
│  │  • signUp()              → Create user in Firebase              │  │
│  │  • signIn()              → Verify & create session              │  │
│  │  • getCurrentUser()       → Retrieve user from session           │  │
│  │  • setSessionCookie()     → Create HTTP-only cookie             │  │
│  │                                                                   │  │
│  │  General Actions (lib/actions/general.action.ts):               │  │
│  │  • createFeedback()       → Generate feedback using Gemini      │  │
│  │  • getFeedbackById()      → Query feedback from Firestore       │  │
│  │  • getInterviewById()     → Query interview from Firestore      │  │
│  │  • getInterviewsByUserId()→ List user's interviews             │  │
│  │  • getLatestInterviews()  → List all finalized interviews      │  │
│  │                                                                   │  │
│  │  API Route (app/api/vapi/generate/route.ts):                   │  │
│  │  • POST /api/vapi/generate → Generate interview questions      │  │
│  └──────────────────────────────────────────────────────────────────┘  │
│                                  ↓                                       │
│         ┌─────────────────────────────────────────────┐                 │
│         │ External Services Called from Server         │                 │
│         │                                              │                 │
│         │ • Firebase Admin SDK (Auth & Firestore)      │                 │
│         │ • Google Gemini API (Question generation)    │                 │
│         │ • Google Gemini API (Feedback generation)    │                 │
│         └─────────────────────────────────────────────┘                 │
└─────────────────────────────────────────────────────────────────────────┘
                                 ↓
┌─────────────────────────────────────────────────────────────────────────┐
│                        DATA LAYER (Firestore)                            │
│                                                                          │
│  Collections:                                                           │
│  ┌────────────────────┐  ┌────────────────────┐  ┌──────────────────┐ │
│  │ users/             │  │ interviews/        │  │ feedback/        │ │
│  │                    │  │                    │  │                  │ │
│  │ • name             │  │ • userId           │  │ • userId         │ │
│  │ • email            │  │ • role             │  │ • interviewId    │ │
│  │ • profileURL       │  │ • type             │  │ • totalScore     │ │
│  │ • resumeURL        │  │ • level            │  │ • categoryScores │ │
│  │                    │  │ • techstack[]      │  │ • strengths[]    │ │
│  │                    │  │ • questions[]      │  │ • improvements[] │ │
│  │                    │  │ • finalized        │  │ • assessment     │ │
│  │                    │  │ • totalScore       │  │ • createdAt      │ │
│  │                    │  │ • feedbackId       │  │                  │ │
│  │                    │  │ • coverImage       │  │                  │ │
│  │                    │  │ • createdAt        │  │                  │ │
│  │                    │  │                    │  │                  │ │
│  └────────────────────┘  └────────────────────┘  └──────────────────┘ │
│                                                                          │
│  Relationships:                                                         │
│  • feedback.userId → users.id                                          │
│  • feedback.interviewId → interviews.id                                │
│  • interviews.userId → users.id                                        │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 🔄 Workflow 1: Authentication & User Setup

```
START
  ↓
User visits /sign-up
  ↓
AuthForm Component (Client):
├─ Renders email, password, name inputs
├─ Uses React Hook Form for state management
└─ Uses Zod schema for validation
  ↓
User fills form and clicks "Sign Up"
  ↓
onSubmit handler in AuthForm:
├─ Validates input with Zod schema
├─ Calls createUserWithEmailAndPassword() [Firebase Client SDK]
│  └─ Creates auth user in Firebase Authentication
└─ Gets userCredential with uid
  ↓
Call Server Action: signUp(uid, name, email)
  ↓
Server-side signUp (auth.action.ts):
├─ Gets Firebase Admin SDK auth & db
├─ Checks if user exists in Firestore
├─ Saves new user to Firestore/users collection
├─ Returns success message
└─ User creation complete in Firestore
  ↓
Toast notification: "Account created successfully"
  ↓
Redirect to /sign-in
  ↓
User enters email/password
  ↓
onSubmit handler in AuthForm:
├─ Calls signInWithEmailAndPassword() [Firebase Client SDK]
└─ Gets userCredential with idToken
  ↓
Call Server Action: signIn(email, idToken)
  ↓
Server-side signIn (auth.action.ts):
├─ Verifies user exists in Firestore/users
├─ Calls setSessionCookie(idToken)
└─ Creates HTTPOnly cookie with session
  ↓
Toast notification: "Signed in successfully"
  ↓
Redirect to / (Dashboard)
  ↓
getCurrentUser() fetches from session cookie
  ↓
END: User authenticated and logged in
```

---

## 🔄 Workflow 2: Create Interview with AI Questions

```
START
  ↓
User at /interview page
  ↓
Agent Component mounted (type="generate")
  ↓
Agent shows form:
├─ Role input: "Frontend Developer"
├─ Type select: "Technical" or "Behavioral"
├─ Level select: "Junior", "Mid", "Senior"
├─ Tech Stack input: "React, Node.js, MongoDB"
└─ Number of Questions: 5
  ↓
User submits form
  ↓
Form handler makes POST request:
POST /api/vapi/generate
{
  type: "Technical",
  role: "Frontend Developer",
  level: "Mid",
  techstack: "React, Node.js",
  amount: 5,
  userid: "user123"
}
  ↓
Server API Route (app/api/vapi/generate/route.ts):
├─ Receives form data
├─ Calls generateText() with Google Gemini:
│  └─ Prompt: "Create 5 technical interview questions for Frontend Developer
│              with React, Node.js, level Mid"
├─ Gemini returns questions as JSON array string
└─ Creates interview object:
   {
     userId: "user123",
     role: "Frontend Developer",
     type: "Technical",
     level: "Mid",
     techstack: ["React", "Node.js"],
     questions: "["Question 1", "Question 2", ...]",
     finalized: true,
     coverImage: "random_image.png",
     createdAt: ISO-timestamp
   }
  ↓
Interview document saved to Firestore/interviews collection
  ↓
Response sent back with success: true
  ↓
Client redirects to /interview/[interviewId]
  ↓
END: Interview created and ready for user to take
```

---

## 🔄 Workflow 3: Take Interview with Voice AI

```
START
  ↓
User at /interview/[interviewId] page
  ↓
Page fetches interview from Firestore using getInterviewById(id)
  ↓
Agent Component mounted (type="interview"):
├─ Shows AI Interviewer avatar
├─ Shows User profile with name
├─ Shows "Call" button
└─ Shows latest transcript message
  ↓
User clicks "Call" button
  ↓
vapi.start() called with interviewer config:
{
  name: "Interviewer",
  firstMessage: "Hello! Thank you for taking the time...",
  transcriber: Deepgram (nova-2),
  voice: 11Labs (sarah voice),
  model: GPT-4,
  system_prompt: "You are a professional interviewer..."
}
  ↓
Vapi WebSocket Connection Established
├─ Deepgram starts listening for audio
├─ 11Labs voice provider ready
└─ GPT-4 model initialized with questions as context
  ↓
vapi triggers "call-start" event
  ↓
callStatus = "ACTIVE"
  ↓
User hears: "Hello! Thank you for taking the time to speak with me today..."
  ↓
User speaks their name
  ↓
Deepgram transcribes: "My name is Yasha"
  ↓
Vapi on("message") event with transcript:
{
  type: "transcript",
  transcriptType: "final",
  role: "user",
  transcript: "My name is Yasha"
}
  ↓
Agent.tsx updates messages state:
messages.push({
  role: "user",
  content: "My name is Yasha"
})
  ↓
GPT-4 processes response:
├─ Input: Transcript + Questions + System Prompt
├─ Context: "This is question 1 of 5"
└─ Generates: "Nice to meet you, Yasha! Let's dive into our first question..."
  ↓
11Labs converts response to speech
  ↓
User hears AI response via speaker
  ↓
Agent updates messages state:
messages.push({
  role: "assistant",
  content: "Nice to meet you, Yasha! Let's dive into..."
})
  ↓
Deepgram listens again for user response
  ↓
[LOOP REPEATS for each question until interview ends]
  ↓
User clicks "End" button OR interview times out
  ↓
vapi.stop() called
  ↓
vapi triggers "call-end" event
  ↓
callStatus = "FINISHED"
  ↓
END: Interview recording complete with full transcript
```

---

## 🔄 Workflow 4: Generate Feedback & Analyze Performance

```
START (Interview just ended)
  ↓
callStatus changes to "FINISHED"
  ↓
useEffect hook triggers (dependency: callStatus)
  ↓
Full conversation transcript in state:
[
  { role: "assistant", content: "Hello! Let me ask first question..." },
  { role: "user", content: "I have 5 years of experience..." },
  { role: "assistant", content: "That's great! Next question..." },
  { role: "user", content: "I use React and Node.js..." },
  ... (full interview)
]
  ↓
Call Server Action: createFeedback()
{
  interviewId: "interview123",
  userId: "user123",
  transcript: [...],
  feedbackId: undefined (new feedback)
}
  ↓
Server-side createFeedback (general.action.ts):
├─ Formats transcript into readable text:
│  "- assistant: Hello! Let me ask first question...
│   - user: I have 5 years of experience...
│   - assistant: That's great! Next question...
│   ..."
│
├─ Calls generateObject() with Google Gemini:
│  ├─ Model: gemini-2.0-flash-001
│  ├─ Prompt: [formatted transcript]
│  ├─ Schema: feedbackSchema with structured fields
│  └─ System Prompt: "You are a professional interviewer analyzing..."
│
└─ Gemini analyzes and returns structured object:
   {
     totalScore: 72,
     categoryScores: {
       communication: 75,
       technicalKnowledge: 68,
       problemSolving: 75,
       culturalFit: 80,
       confidence: 70
     },
     strengths: [
       "Clear communication skills",
       "Good problem-solving approach",
       "Demonstrated practical experience"
     ],
     areasForImprovement: [
       "Could provide more detailed technical explanations",
       "Needs confidence in niche areas"
     ],
     finalAssessment: "Overall, you showed promise as a candidate..."
   }
  ↓
Feedback document created in Firestore/feedback:
{
  userId: "user123",
  interviewId: "interview123",
  totalScore: 72,
  categoryScores: {...},
  strengths: [...],
  areasForImprovement: [...],
  finalAssessment: "...",
  createdAt: ISO-timestamp
}
  ↓
Interview document updated in Firestore:
PATCH /interviews/interview123
{
  feedbackId: "feedback123",
  totalScore: 72,
  finalized: true
}
  ↓
Server returns success with feedbackId
  ↓
Client redirects: /feedback?fid=feedback123
  ↓
Feedback page displays:
├─ Overall Score: 72/100
├─ Category breakdown chart
├─ Strengths listed
├─ Areas for improvement
└─ Final assessment text
  ↓
END: User receives detailed performance feedback
```

---

## 🔄 Workflow 5: Dashboard & History

```
START
  ↓
User visits / (home page)
  ↓
Home page component (app/(root)/page.tsx):
├─ Calls getCurrentUser() → Returns authenticated user from session
├─ If not authenticated → Redirect to /sign-up
└─ If authenticated → Fetch interviews
  ↓
Parallel fetches:
├─ getInterviewsByUserId(userId)
│  └─ Queries Firestore/interviews where userId = user.id
│     Returns: [array of user's interviews with feedback]
│
└─ getLatestInterviews(userId)
   └─ Queries Firestore/interviews where:
      ├─ finalized = true
      ├─ userId ≠ user.id (other people's interviews)
      └─ Sorted by createdAt DESC, limit 20
      Returns: [array of public interviews to take]
  ↓
Page renders two sections:
├─ "Your Interviews" Section:
│  └─ Maps through userInterviews array
│     └─ Each interview as InterviewCard component
│        ├─ Shows: role, type, techstack
│        ├─ Shows: createdAt date
│        ├─ Shows: totalScore (if completed)
│        └─ Clickable to view feedback
│
└─ "Take Interviews" Section:
   └─ Maps through allInterview array
      └─ Each interview as InterviewCard component
         ├─ Shows: role, type, techstack
         ├─ Shows: createdAt date
         ├─ Shows: creator name
         └─ Clickable to start interview
  ↓
Dashboard component (dashboard/page.tsx):
├─ Shows SkillRadar chart of performance
├─ Shows PerformanceChart (score trends)
└─ Shows RecentInterviews summary
  ↓
User can:
├─ Click interview card → See full feedback (/feedback?fid=...)
├─ Click "Start Interview" → Generate new interview
├─ Click "Take Interview" → Join existing interview
└─ View performance trends and skill breakdown
  ↓
END: User can track progress and plan practice
```

---

## 🔐 Security & Data Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                    SECURITY LAYERS                              │
└─────────────────────────────────────────────────────────────────┘

1. AUTHENTICATION LAYER
   ├─ Firebase Authentication (email/password hashing)
   ├─ Session cookies (HTTPOnly, Secure, SameSite=Lax)
   ├─ Firebase Admin SDK verifies session server-side
   └─ 1-week expiry for session tokens

2. AUTHORIZATION LAYER
   ├─ getCurrentUser() checks valid session
   ├─ Firestore Security Rules enforce:
   │  ├─ Users can only read/write their own data
   │  ├─ Interviews are readable by all authenticated users
   │  └─ Feedback is read-only for the user
   └─ Server Actions verify user ownership before DB operations

3. DATA PROTECTION
   ├─ Sensitive operations (auth, DB writes) via Server Actions
   ├─ API keys stored in environment variables (not exposed)
   ├─ Firestore Admin SDK used on server only
   ├─ Client SDK has restricted permissions
   └─ All data validated with Zod before storage

4. COMMUNICATION SECURITY
   ├─ HTTPS for all requests (enforced in production)
   ├─ Server Actions use secure tokens automatically
   ├─ WebSocket connection (Vapi) uses TLS
   └─ CORS configured for trusted domains only

┌─────────────────────────────────────────────────────────────────┐
│                    DATA FLOW SECURITY                           │
└─────────────────────────────────────────────────────────────────┘

User Input
   ↓
[CLIENT] Zod validation (frontend catch obvious errors)
   ↓
[SERVER] Server Action receives data
   ↓
[SERVER] Firebase Admin SDK verifies user session
   ↓
[SERVER] Zod validation (server-side validation - main gate)
   ↓
[SERVER] Authorization check (Does user own this resource?)
   ↓
[SERVER] Firestore operation (read/write with Admin SDK)
   ↓
[SERVER] Response sent back to client
   ↓
[CLIENT] Display result to user

Error at any step → Return error message, not internal details
```

---

## 📊 API Endpoints

```
┌─────────────────────────────────────────────────────────────────┐
│                    API ENDPOINTS                                │
└─────────────────────────────────────────────────────────────────┘

1. QUESTION GENERATION
   POST /api/vapi/generate
   Body: {
     type: "Technical|Behavioral",
     role: string,
     level: string,
     techstack: string,
     amount: number,
     userid: string
   }
   Action: Calls Google Gemini to generate questions
   Returns: { success: true/false }
   Stores: Interview document in Firestore

2. SERVER ACTIONS (via Next.js)

   Auth Actions:
   └─ signUp(uid, name, email, password)
   └─ signIn(email, idToken)
   └─ signOut()
   └─ getCurrentUser() → User | null
   └─ isAuthenticated() → boolean
   └─ setSessionCookie(idToken)

   Database Actions:
   └─ createFeedback({interviewId, userId, transcript, feedbackId})
   └─ getFeedbackById(id)
   └─ getInterviewById(id)
   └─ getFeedbackByInterviewId({interviewId, userId})
   └─ getLatestInterviews({userId, limit})
   └─ getInterviewsByUserId(userId)
   └─ attachFeedbackToInterview(interviewId, feedbackId, score)
```

---

## 🎯 Key Integration Points

```
┌────────────────────────────────────────────────────────────────────┐
│              EXTERNAL SERVICE INTEGRATIONS                          │
└────────────────────────────────────────────────────────────────────┘

1. FIREBASE (firebaseConfig in firebase/client.ts)
   └─ Firebase Auth → Email/Password authentication
   └─ Firestore Database → Stores users, interviews, feedback

2. VAPI SDK (vapi.sdk.ts)
   └─ Vapi("NEXT_PUBLIC_VAPI_WEB_TOKEN")
   └─ Used in Agent.tsx for voice interviews
   └─ Manages internal integrations:
      ├─ Deepgram (Speech-to-Text)
      ├─ 11Labs (Text-to-Speech)
      └─ GPT-4 (LLM for responses)

3. GOOGLE GEMINI API (@ai-sdk/google)
   └─ Question Generation: app/api/vapi/generate/route.ts
   └─ Feedback Generation: lib/actions/general.action.ts
   └─ Model: gemini-2.0-flash-001 (fast & cost-effective)

4. CHART.JS + REACT CHARTJS
   └─ Dashboard visualization components
   └─ Skill radar, performance trends

5. SHADCN/UI + RADIX UI
   └─ Accessible components used throughout
   └─ Button, Form, Input, Label elements

All external calls are either:
- From client (Firebase Client, Vapi, Tailwind)
- From server (Firebase Admin, Gemini API via Server Actions)
```

---

This architecture ensures:
✅ **Scalability**: Serverless + Firestore auto-scaling
✅ **Security**: Multiple validation layers, session verification
✅ **Performance**: SSR, optimized components, efficient queries
✅ **Maintainability**: Clear separation of concerns, type safety
✅ **User Experience**: Real-time feedback, responsive UI
