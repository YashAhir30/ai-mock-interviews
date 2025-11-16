import { HolographicBadge } from "@/components/ui/futuristic";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface RecentInterviewsProps {
  interviews: Interview[];
}

const RecentInterviews = ({ interviews }: RecentInterviewsProps) => {
  const recentInterviews = [...interviews]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
    .slice(0, 5);

  return (
    <div className="space-y-4">
      {recentInterviews.map((interview) => {
        const fid = (interview as any).feedbackId as string | undefined;
        const feedback = (interview as any).feedback as Feedback | undefined;

        const truncate = (text: string, n = 120) =>
          text.length > n ? text.slice(0, n).trim() + "..." : text;

        return (
          <div key={interview.id} className="block group">
            <div className="glass-effect p-4 rounded-lg transition-all duration-300 hover:shadow-glow">
              <div className="flex items-center justify-between">
                <div>
                  <Link href={`/interview/${interview.id}`} className="block">
                    <h3 className="text-lg font-semibold mb-2">
                      {interview.role}
                    </h3>
                    <div className="flex gap-2 flex-wrap">
                      {interview.techstack.map((tech) => (
                        <HolographicBadge key={tech}>{tech}</HolographicBadge>
                      ))}
                    </div>
                  </Link>
                  {feedback?.finalAssessment ? (
                    <p className="mt-2 text-sm text-secondary-light">
                      {truncate(feedback.finalAssessment, 140)}
                    </p>
                  ) : null}
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold gradient-text">
                    {interview.totalScore
                      ? `${interview.totalScore}%`
                      : "In Progress"}
                  </p>
                  <p className="text-sm text-secondary-light">
                    {new Date(interview.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>

              {fid ? (
                <div className="mt-3 flex gap-2 justify-end">
                  <Link href={`/feedback?fid=${fid}`}>
                    <Button variant="secondary" size="sm">
                      View Feedback
                    </Button>
                  </Link>
                </div>
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default RecentInterviews;
