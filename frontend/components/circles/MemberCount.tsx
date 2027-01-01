import { getFormatter, getTranslations } from "next-intl/server";
import { Avatar } from "@/components/ui/Avatar";
import { showsMembers } from "@/lib/circles";
import type { Circle } from "@/types/circle";

// A few overlapping faces and the count. Faces are decoration (no names), so they're hidden from screen readers.
export async function MemberCount({ circle, size = 32 }: { circle: Pick<Circle, "memberCount" | "members">; size?: number }) {
  if (!showsMembers(circle.memberCount)) return null;
  const [t, format] = await Promise.all([getTranslations("circles"), getFormatter()]);

  return (
    <div className="flex items-center gap-3">
      {circle.members.length > 0 && (
        <span aria-hidden="true" className="flex -space-x-2 rtl:space-x-reverse">
          {circle.members.map((member, i) => (
            <Avatar key={i} avatar={member.avatar} size={size} className="ring-2 ring-surface" />
          ))}
        </span>
      )}
      <span className="text-[15px] text-body">
        {t("members", { count: circle.memberCount, formatted: format.number(circle.memberCount) })}
      </span>
    </div>
  );
}
