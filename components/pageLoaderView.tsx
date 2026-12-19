export default function PageLoaderView() {
  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-white"
      role="status"
      aria-live="polite"
      aria-label="Loading"
    >
      {/* Native img keeps GIF animation; next/image can freeze frames. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/load.gif"
        alt="Loading"
        width={180}
        height={180}
        className="h-[140px] w-[140px] object-contain sm:h-[180px] sm:w-[180px]"
      />
    </div>
  );
}
