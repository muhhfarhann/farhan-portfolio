interface Parameter {
  click: boolean;
  handleClick: () => void;
}

export default function MenuButton({ click, handleClick }: Parameter) {
  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Toggle Menu"
      className="md:hidden flex flex-col justify-center items-center w-9 h-9 border border-[#E0DFDC] dark:border-[#38434F] bg-[#F4F2EE] dark:bg-[#293138] rounded-full transition hover:border-[#0A66C2] focus:outline-none cursor-pointer"
    >
      <div className="flex flex-col items-center justify-center space-y-1">
        <span
          className={`w-4 h-0.5 bg-[#191919] dark:bg-zinc-200 transition-all duration-300 ${
            click ? "rotate-45 translate-y-1.5" : ""
          }`}
        />
        <span
          className={`w-4 h-0.5 bg-[#191919] dark:bg-zinc-200 transition-all duration-300 ${
            click ? "opacity-0" : "opacity-100"
          }`}
        />
        <span
          className={`w-4 h-0.5 bg-[#191919] dark:bg-zinc-200 transition-all duration-300 ${
            click ? "-rotate-45 -translate-y-1.5" : ""
          }`}
        />
      </div>
    </button>
  );
}
