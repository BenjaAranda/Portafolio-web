import Image from 'next/image';

export function SocialIcon({ network }: { network: 'github' | 'linkedin' }) {
  return (
    <Image
      className={`social-mark social-mark--${network}`}
      src={`/brands/social/${network}.webp`}
      alt=""
      width={18}
      height={18}
      unoptimized
    />
  );
}

export function Spark({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      width="56"
      height="56"
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M50 0v100M0 50h100M14.6 14.6l70.8 70.8M14.6 85.4l70.8-70.8"
        stroke="currentColor"
        strokeWidth="8"
      />
    </svg>
  );
}

/** Arrow leaving a box: marks a link that opens the live site. */
export function ExternalIcon() {
  return (
    <svg
      className="external-mark"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
    </svg>
  );
}
