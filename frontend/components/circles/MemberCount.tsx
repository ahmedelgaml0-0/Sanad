import Image from "next/image";
import { getFormatter, getTranslations } from "next-intl/server";
import { avatarSrc } from "@/lib/avatars";
import type { Circle } from "@/types/circle";

// A few overlapping faces and the count. Faces are decoration (no names), so they're hidden from screen readers.
export async function MemberCount({ circle, size = 32 }: { circle: Pick<Circle, "memberCount" | "members">; size?: number }) {
  const [t, format] = await Promise.all([getTranslations("circles"), getFormatter()]);

  return (
    <div className="flex items-center gap-3">
      {circle.members.length > 0 && (
        <span aria-hidden="true" className="flex -space-x-2 rtl:space-x-reverse">
          {circle.members.map((member, i) => (
            <Image
              key={i}
              src={avatarSrc(member.avatar)}
              alt=""
              width={size}
              height={size}
              className="rounded-full bg-sage-tint ring-2 ring-surface"
              style={{ width: size, height: size }}
            />
          ))}
        </span>
      )}
      <span className="text-[15px] text-body">
        {t("members", { count: circle.memberCount, formatted: format.number(circle.memberCount) })}
      </span>
    </div>
  );
}
