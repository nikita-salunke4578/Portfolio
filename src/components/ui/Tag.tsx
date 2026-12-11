export default function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full bg-mist px-3 py-1 text-sm font-medium text-pine">
      {children}
    </span>
  );
}
