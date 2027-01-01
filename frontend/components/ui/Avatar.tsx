import Image from "next/image";
import { avatarSrc, avatarTint, type AvatarKey } from "@/lib/avatars";

type AvatarProps = {
  avatar: AvatarKey;
  // The largest size it's shown at; shrink it with classes, so the picture is always sharp enough.
  size?: number;
  // Only when the picture is the content, as in the picker. Elsewhere the name is written next to it.
  alt?: string;
  className?: string;
};

export function Avatar({ avatar, size = 40, alt = "", className = "" }: AvatarProps) {
  return (
    <span className={`inline-block shrink-0 overflow-hidden rounded-full ${avatarTint[avatar]} ${className}`} style={{ width: size, height: size }}>
      <Image src={avatarSrc(avatar)} alt={alt} width={size} height={size} className="size-full object-cover" />
    </span>
  );
}
