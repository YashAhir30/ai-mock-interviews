import { cn } from "@/lib/utils";
import { theme } from "@/constants/theme";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  glowEffect?: boolean;
}

export const GlassCard = ({ 
  children, 
  className,
  glowEffect = false,
  ...props 
}: GlassCardProps) => {
  return (
    <div
      className={cn(
        "relative rounded-xl p-6",
        "bg-opacity-70 backdrop-blur-xl",
        "border border-white/10",
        "transition-all duration-300 ease-in-out",
        glowEffect && "hover:shadow-glow",
        className
      )}
      style={{
        background: theme.glass.background,
        borderColor: "rgba(255, 255, 255, 0.1)",
      }}
      {...props}
    >
      {children}
    </div>
  );
};

interface NeonTextProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  color?: keyof typeof theme.colors.accent;
  className?: string;
}

export const NeonText = ({
  children,
  color = "blue",
  className,
  ...props
}: NeonTextProps) => {
  return (
    <span
      className={cn(
        "transition-all duration-300",
        "hover:brightness-110",
        className
      )}
      style={{
        color: theme.colors.accent[color],
        textShadow: `0 0 10px ${theme.colors.accent[color]}`,
      }}
      {...props}
    >
      {children}
    </span>
  );
};

interface HolographicBadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export const HolographicBadge = ({
  children,
  className,
  ...props
}: HolographicBadgeProps) => {
  return (
    <div
      className={cn(
        "inline-flex items-center px-3 py-1",
        "rounded-full text-sm font-medium",
        "bg-gradient-to-r from-primary-light/20 to-secondary-light/20",
        "border border-white/10",
        "transition-all duration-300",
        "hover:shadow-glow hover:scale-105",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

interface GradientBorderProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export const GradientBorder = ({
  children,
  className,
  ...props
}: GradientBorderProps) => {
  return (
    <div
      className={cn(
        "p-[1px] rounded-xl",
        "bg-gradient-to-r from-primary to-secondary",
        "transition-all duration-300",
        "hover:shadow-glow",
        className
      )}
      {...props}
    >
      <div className="h-full w-full bg-background-primary rounded-xl">
        {children}
      </div>
    </div>
  );
};