import type { LucideIcon } from "lucide-react";

type Props = {
  icon: LucideIcon;
  eyebrow: string;
  title: string;
  description?: string;
  actions?: React.ReactNode;
};

export function SectionHeader({ icon: Icon, eyebrow, title, description, actions }: Props) {
  return (
    <div className="mb-6 flex flex-col justify-between gap-3 pb-2 md:flex-row md:items-end">
      <div>
        <div className="mb-1 flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
          <Icon className="size-[18px]" />
          <span>{eyebrow}</span>
        </div>
        <h2 className="font-heading text-[32px] font-semibold leading-10 tracking-tight">{title}</h2>
        {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
      </div>
      {actions}
    </div>
  );
}