"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

const COLLAPSED_LINES = 3;

type TripsInformationItemProps = {
  title: string;
  description: string;
  icon: ReactNode;
  className?: string;
};

export default function TripsInformationItem({
  title,
  description,
  icon,
  className = "",
}: TripsInformationItemProps) {
  const textId = useId();
  const textRef = useRef<HTMLParagraphElement>(null);
  const [expanded, setExpanded] = useState(false);
  // Stays false until the collapse animation ends, so the text isn't cut early
  const [clamped, setClamped] = useState(true);
  const [fullHeight, setFullHeight] = useState(0);
  const [hasMore, setHasMore] = useState(false);

  // Re-measure whenever the text wraps differently (resize, font load)
  useEffect(() => {
    const text = textRef.current;
    if (!text) return;

    const observer = new ResizeObserver(() => {
      const lineHeight = parseFloat(getComputedStyle(text).lineHeight);

      setFullHeight(text.scrollHeight);
      setHasMore(text.scrollHeight > lineHeight * COLLAPSED_LINES + 1);
    });

    observer.observe(text);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    if (!expanded) setClamped(false);
    setExpanded(!expanded);
  };

  return (
    <div className={className}>
      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#64D721]/10">
        {icon}
      </div>

      <div className="min-w-0">
        <h3 className="mb-2 text-lg font-semibold leading-snug text-[#003B73]">
          {title}
        </h3>

        <div
          className="overflow-hidden transition-[max-height] duration-300 ease-in-out motion-reduce:duration-[1ms]"
          // 4.5rem = 3 lines of leading-6
          style={{ maxHeight: expanded ? fullHeight : "4.5rem" }}
          onTransitionEnd={() => {
            if (!expanded) setClamped(true);
          }}
        >
          <p
            id={textId}
            ref={textRef}
            className={`text-sm leading-6 text-gray-600 ${
              clamped ? "line-clamp-3" : ""
            }`}
          >
            {description}
          </p>
        </div>

        {hasMore && (
          <button
            type="button"
            onClick={toggle}
            aria-expanded={expanded}
            aria-controls={textId}
            aria-label={`${expanded ? "See less" : "See more"} about ${title}`}
            className="mt-2 inline-flex cursor-pointer items-center gap-1 text-sm font-semibold text-[#003B73] transition-colors hover:text-[#64D721]"
          >
            {expanded ? "See Less" : "See More"}
            <ChevronDown
              size={15}
              className={`transition-transform duration-300 ${
                expanded ? "rotate-180" : ""
              }`}
            />
          </button>
        )}
      </div>
    </div>
  );
}
