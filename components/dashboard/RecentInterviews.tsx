import { HolographicBadge } from "@/components/ui/futuristic";
import Link from "next/link";

interface RecentInterviewsProps {
  interviews: Interview[];
}

const RecentInterviews = ({ interviews }: RecentInterviewsProps) => {
  const recentInterviews = [...interviews]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  return (
    <div className="space-y-4">
      {recentInterviews.map((interview) => (
        <Link
          key={interview.id}
          href={`/interview/${interview.id}`}
          className="block group"
        >
          <div className="glass-effect p-4 rounded-lg transition-all duration-300 hover:shadow-glow">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold mb-2">{interview.role}</h3>
                <div className="flex gap-2 flex-wrap">
                  {interview.techstack.map((tech) => (
                    <HolographicBadge key={tech}>{tech}</HolographicBadge>
                  ))}
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold gradient-text">
                  {interview.totalScore ? `${interview.totalScore}%` : "In Progress"}
                </p>
                <p className="text-sm text-secondary-light">
                  {new Date(interview.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default RecentInterviews;