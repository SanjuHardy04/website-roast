export function LoadingDots() {
  return (
    <span className="inline-flex items-center">
      <span className="mx-[1px] h-1.5 w-1.5 animate-[blink_1s_infinite] rounded-full bg-current"></span>
      <span className="mx-[1px] h-1.5 w-1.5 animate-[blink_1s_infinite_0.2s] rounded-full bg-current"></span>
      <span className="mx-[1px] h-1.5 w-1.5 animate-[blink_1s_infinite_0.4s] rounded-full bg-current"></span>
    </span>
  );
}
