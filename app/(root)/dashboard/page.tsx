import {
  GlassCard,
  NeonText,
  HolographicBadge,
} from "@/components/ui/futuristic";
import { getCurrentUser } from "@/lib/actions/auth.action";
import {
  getInterviewsByUserId,
  getFeedbackById,
  getFeedbackByInterviewId,
  attachFeedbackToInterview,
} from "@/lib/actions/general.action";
import PerformanceChart from "@/components/dashboard/PerformanceChart";
import SkillRadar from "@/components/dashboard/SkillRadar";
import RecentInterviews from "@/components/dashboard/RecentInterviews";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  const interviews = await getInterviewsByUserId(user?.id || "");

  // Attach feedback object to interviews that have feedbackId
  const interviewsWithFeedback = await Promise.all(
    (interviews || []).map(async (iv) => {
      if ((iv as any).feedbackId) {
        const fb = await getFeedbackById((iv as any).feedbackId);
        return { ...iv, feedback: fb } as Interview & { feedback?: Feedback };
      }

      // Fallback: try to find a feedback doc by interviewId + userId
      const fbByInterview = await getFeedbackByInterviewId({
        interviewId: iv.id,
        userId: user?.id!,
      });

      if (fbByInterview) {
        // If interview doc doesn't have feedbackId, write it back for denormalized reads
        if (!(iv as any).feedbackId && fbByInterview?.id) {
          try {
            await attachFeedbackToInterview(
              iv.id,
              fbByInterview.id,
              fbByInterview.totalScore
            );
            // also reflect it in the returned object
            (iv as any).feedbackId = fbByInterview.id;
          } catch (e) {
            // ignore errors, but log server-side
            console.error("Could not attach feedbackId to interview", e);
          }
        }

        return { ...iv, feedback: fbByInterview } as Interview & {
          feedback?: Feedback;
        };
      }

      return iv as Interview;
    })
  );

  // Calculate overall stats
  const totalInterviews = interviewsWithFeedback?.length || 0;
  const averageScore =
    (interviewsWithFeedback?.reduce(
      (acc, interview) => acc + (interview.totalScore || 0),
      0
    ) || 0) / (totalInterviews || 1);
  const completedInterviews =
    interviewsWithFeedback?.filter((i) => i.finalized).length || 0;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">
        Welcome back, <NeonText color="blue">{user?.name}</NeonText>
      </h1>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <GlassCard className="text-center" glowEffect>
          <h3 className="text-lg text-secondary-light mb-2">
            Total Interviews
          </h3>
          <p className="text-4xl font-bold gradient-text">{totalInterviews}</p>
        </GlassCard>

        <GlassCard className="text-center" glowEffect>
          <h3 className="text-lg text-secondary-light mb-2">Average Score</h3>
          <p className="text-4xl font-bold gradient-text">
            {averageScore.toFixed(1)}%
          </p>
        </GlassCard>

        <GlassCard className="text-center" glowEffect>
          <h3 className="text-lg text-secondary-light mb-2">Completed</h3>
          <p className="text-4xl font-bold gradient-text">
            {completedInterviews}
          </p>
        </GlassCard>
      </div>

      {/* Performance Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <GlassCard>
          <h2 className="text-2xl font-bold mb-4">Performance Trend</h2>
          <PerformanceChart interviews={interviews || []} />
          <PerformanceChart interviews={interviewsWithFeedback || []} />
        </GlassCard>

        <GlassCard>
          <h2 className="text-2xl font-bold mb-4">Skill Analysis</h2>
          <SkillRadar interviews={interviewsWithFeedback || []} />
        </GlassCard>
      </div>

      {/* Recent Interviews */}
      <GlassCard>
        <h2 className="text-2xl font-bold mb-4">Recent Interviews</h2>
        <RecentInterviews interviews={interviewsWithFeedback || []} />
      </GlassCard>
    </div>
  );
}
