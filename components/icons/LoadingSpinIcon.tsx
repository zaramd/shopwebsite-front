const LoadingSpinIcon = ({
  size = 48,
  className = "",
}: {
  size?: number;
  className?: string;
}) => {
  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="currentColor"
        role="status"
        aria-label="Loading"
        className={`animate-spin ${className}`}
      >
        <circle cx="24" cy="6" r="5.5" />
        <circle cx="11.27" cy="11.27" r="4.8" />
        <circle cx="6" cy="24" r="4.1" />
        <circle cx="11.27" cy="36.73" r="3.5" />
        <circle cx="24" cy="42" r="2.9" />
        <circle cx="36.73" cy="36.73" r="2.3" />
        <circle cx="42" cy="24" r="1.8" />
        <circle cx="36.73" cy="11.27" r="1.3" />
      </svg>
    </div>
  );
};

export default LoadingSpinIcon;
