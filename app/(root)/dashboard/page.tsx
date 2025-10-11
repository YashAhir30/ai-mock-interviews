import { GlassCard, NeonText, HolographicBadge } from "@/components/ui/futuristic";
import { getCurrentUser } from "@/lib/actions/auth.action";
import { getInterviewsByUserId } from "@/lib/actions/general.action";
import PerformanceChart from "@/components/dashboard/PerformanceChart";
import SkillRadar from "@/components/dashboard/SkillRadar";
import RecentInterviews from "@/components/dashboard/RecentInterviews";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  const interviews = await getInterviewsByUserId(user?.id || "");

  // Calculate overall stats
  const totalInterviews = interviews?.length || 0;
  const averageScore = interviews?.reduce((acc, interview) => acc + (interview.score || 0), 0) / totalInterviews || 0;
  const completedInterviews = interviews?.filter(i => i.status === "completed").length || 0;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">
        Welcome back, <NeonText color="blue">{user?.name}</NeonText>
      </h1>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <GlassCard className="text-center" glowEffect>
          <h3 className="text-lg text-secondary-light mb-2">Total Interviews</h3>
          <p className="text-4xl font-bold gradient-text">{totalInterviews}</p>
        </GlassCard>
        
        <GlassCard className="text-center" glowEffect>
          <h3 className="text-lg text-secondary-light mb-2">Average Score</h3>
          <p className="text-4xl font-bold gradient-text">{averageScore.toFixed(1)}%</p>
        </GlassCard>
        
        <GlassCard className="text-center" glowEffect>
          <h3 className="text-lg text-secondary-light mb-2">Completed</h3>
          <p className="text-4xl font-bold gradient-text">{completedInterviews}</p>
        </GlassCard>
      </div>

      {/* Performance Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <GlassCard>
          <h2 className="text-2xl font-bold mb-4">Performance Trend</h2>
          <PerformanceChart interviews={interviews || []} />
        </GlassCard>

        <GlassCard>
          <h2 className="text-2xl font-bold mb-4">Skill Analysis</h2>
          <SkillRadar interviews={interviews || []} />
        </GlassCard>
      </div>

      {/* Recent Interviews */}
      <GlassCard>
        <h2 className="text-2xl font-bold mb-4">Recent Interviews</h2>
        <RecentInterviews interviews={interviews || []} />
      </GlassCard>
    </div>
  );
}