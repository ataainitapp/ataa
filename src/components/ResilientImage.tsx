import { useState } from "react";
import { HeartHandshake } from "lucide-react";

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  className = "",
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 bg-[#E5EFE8] text-[#1B4332] p-8 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-xl bg-[#1B4332]/10 flex items-center justify-center">
          <HeartHandshake className="w-6 h-6 text-[#1B4332]" aria-hidden="true" />
        </div>
        <p className="text-sm font-medium text-[#1B4332]">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
