export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 py-10">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-5 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <div className="font-headline text-lg font-bold">AVIZENITH</div>
          <p className="mt-2 font-label text-xs uppercase tracking-[0.25em] text-on-surface/45">Digital Precision Hub</p>
        </div>
        <p className="text-sm text-on-surface/45">Copyright 2026 AVIZENITH. All rights reserved.</p>
      </div>
    </footer>
  );
}
