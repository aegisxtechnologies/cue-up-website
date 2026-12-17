type Props = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  /** Load only when scrolled near: for pages with many screens. */
  lazy?: boolean;
};

/** A real app screen in a dark phone frame. Every screen shows invented sample data. */
export default function PhoneShot({ src, alt, className, priority, lazy }: Props) {
  return (
    <div className={`phone${className ? ` ${className}` : ""}`}>
      <img
        src={src}
        alt={alt}
        width="560"
        height="1212"
        decoding="async"
        loading={lazy ? "lazy" : undefined}
        fetchPriority={priority ? "high" : "low"}
      />
    </div>
  );
}
