import { GlassCard } from "@/components/ui/futuristic";
import { theme } from "@/constants/theme";

export default function FuturisticLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className="min-h-screen w-full bg-background-primary text-white"
      style={{
        backgroundImage: `
          radial-gradient(circle at 50% 0%, ${theme.colors.primary.default}15 0%, transparent 50%),
          radial-gradient(circle at 0% 50%, ${theme.colors.secondary.default}15 0%, transparent 50%)
        `,
      }}
    >
      <div className="container mx-auto px-4 py-8">
        <GlassCard className="min-h-[calc(100vh-4rem)]">
          {children}
        </GlassCard>
      </div>
    </div>
  );
}