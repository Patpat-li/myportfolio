"use client";

import Image from "next/image";
import { useState } from "react";

type ProfilePhotoProps = {
  className: string;
  fallbackClassName?: string;
  sizes?: string;
  loading?: "eager" | "lazy";
};

export default function ProfilePhoto({
  className,
  fallbackClassName = "",
  sizes = "(max-width: 640px) 160px, 224px",
  loading,
}: ProfilePhotoProps) {
  const [failed, setFailed] = useState(false);

  return (
    <span className={`photo-frame relative inline-flex shrink-0 items-center justify-center overflow-hidden bg-surface ${className}`}>
      {failed ? (
        <span className={`font-mono font-semibold text-accent ${fallbackClassName}`} aria-label="CL initials">
          CL
        </span>
      ) : (
        <Image
          src="/profile.jpg"
          alt="Photo of Cheron Patrick A. Lisondra"
          width={768}
          height={768}
          sizes={sizes}
          className="h-full w-full object-cover object-center"
          onError={() => setFailed(true)}
          loading={loading}
        />
      )}
    </span>
  );
}
