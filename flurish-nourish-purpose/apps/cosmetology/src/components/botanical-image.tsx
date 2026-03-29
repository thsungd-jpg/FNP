"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";

type BotanicalImageProps = Omit<ImageProps, "src"> & {
  src: string;
  fallbackSrc?: string | string[] | null;
};

export function BotanicalImage({ src, fallbackSrc = null, alt, unoptimized, ...props }: BotanicalImageProps) {
  const [currentSrc, setCurrentSrc] = useState<string | null>(src);
  const attemptedSourcesRef = useRef<Set<string>>(new Set([src]));

  const fallbackSources = (Array.isArray(fallbackSrc) ? fallbackSrc : [fallbackSrc]).filter(
    (candidate): candidate is string => Boolean(candidate),
  );

  useEffect(() => {
    attemptedSourcesRef.current = new Set([src]);
    setCurrentSrc(src);
  }, [src]);

  if (!currentSrc) {
    return null;
  }

  const shouldSkipOptimization = unoptimized ?? currentSrc.startsWith("/images/");

  const handleError = () => {
    const nextFallback = fallbackSources.find(
      (candidate) => !attemptedSourcesRef.current.has(candidate),
    );

    if (nextFallback) {
      attemptedSourcesRef.current.add(nextFallback);
      setCurrentSrc(nextFallback);
      return;
    }

    setCurrentSrc(null);
  };

  if (currentSrc.startsWith("/images/")) {
    const {
      fill,
      width,
      height,
      className,
      sizes: _sizes,
      priority,
      loader: _loader,
      quality: _quality,
      placeholder: _placeholder,
      blurDataURL: _blurDataURL,
      onLoadingComplete: _onLoadingComplete,
      ...imgProps
    } = props;

    return (
      <img
        {...imgProps}
        src={currentSrc}
        alt={alt}
        width={fill ? undefined : width}
        height={fill ? undefined : height}
        className={className}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        onError={handleError}
        style={
          fill
            ? {
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                ...(imgProps.style ?? {}),
              }
            : imgProps.style
        }
      />
    );
  }

  return (
    <Image
      {...props}
      src={currentSrc}
      alt={alt}
      unoptimized={shouldSkipOptimization}
      onError={handleError}
    />
  );
}
