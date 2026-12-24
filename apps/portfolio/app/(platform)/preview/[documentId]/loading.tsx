import Image from "next/image";

/**
 * Previews are fetched per request, so they keep a loading state. The marketing pages are static
 * and have none, so their HTML is not streamed into a hidden div.
 */
export default function PreviewLoading() {
  return (
    <div
      className="bg-paper flex min-h-screen items-center justify-center p-6"
      role="status"
      aria-label="Loading"
    >
      <Image
        src="/veriworkly-logo-128.png"
        width={40}
        height={40}
        alt=""
        priority
        className="motion-safe:animate-pulse"
      />
    </div>
  );
}
