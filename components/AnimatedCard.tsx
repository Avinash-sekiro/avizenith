import React from "react";

interface AnimatedCardProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  buttonText?: string;
  listItems?: string[];
}

export default function AnimatedCard({ icon, title, description, buttonText, listItems }: AnimatedCardProps) {
  return (
    <div className="group relative flex w-full flex-col gap-4 rounded-2xl bg-[#14151a] p-6 shadow-[0px_-16px_24px_0px_rgba(255,255,255,0.05)_inset]"
      style={{
        backgroundImage: `
          radial-gradient(at 88% 40%, #14151a 0px, transparent 85%),
          radial-gradient(at 49% 30%, #14151a 0px, transparent 85%),
          radial-gradient(at 14% 26%, #14151a 0px, transparent 85%),
          radial-gradient(at 0% 64%, hsl(189, 99%, 15%) 0px, transparent 85%),
          radial-gradient(at 41% 94%, hsl(189, 97%, 25%) 0px, transparent 85%),
          radial-gradient(at 100% 99%, hsl(188, 94%, 10%) 0px, transparent 85%)
        `
      }}
    >
      {/* Animated Border Container */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-[-10] h-[calc(100%+2px)] w-[calc(100%+2px)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl bg-gradient-to-t from-white/40 to-white/10">
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-[200] h-40 w-[200%] origin-left -translate-x-1/2 -translate-y-1/2 animate-[spin_8s_linear_infinite] bg-[linear-gradient(0deg,rgba(255,255,255,0)_0%,hsl(189,100%,50%)_40%,hsl(189,100%,50%)_60%,rgba(102,102,102,0)_100%)]" />
      </div>

      {icon && (
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cyan-400/10 font-headline font-bold text-cyan-400">
          {icon}
        </div>
      )}

      <div className="flex flex-col">
        <span className="text-xl font-bold text-white">{title}</span>
        <p className="mt-2 text-sm text-gray-300 leading-relaxed">{description}</p>
      </div>

      <hr className="my-2 h-[1px] w-full border-none bg-[#28282c]" />

      {listItems && listItems.length > 0 && (
        <ul className="flex flex-col gap-2">
          {listItems.map((item, idx) => (
            <li key={idx} className="flex items-center gap-2">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#18c6e0]">
                <svg className="h-3 w-3 fill-black" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                  <path clipRule="evenodd" d="M12.416 3.376a.75.75 0 0 1 .208 1.04l-5 7.5a.75.75 0 0 1-1.154.114l-3-3a.75.75 0 0 1 1.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 0 1 1.04-.207Z" fillRule="evenodd" />
                </svg>
              </span>
              <span className="text-xs text-white">{item}</span>
            </li>
          ))}
        </ul>
      )}

      {buttonText && (
        <button className="mt-auto w-full cursor-pointer rounded-full border-none bg-gradient-to-t from-[#18c6e0] to-[#00818c] p-3 text-xs font-bold text-white shadow-[inset_0_-2px_25px_-4px_rgba(255,255,255,0.4)] transition hover:opacity-90">
          {buttonText}
        </button>
      )}
    </div>
  );
}
