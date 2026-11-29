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
      className="sm:hidden flex flex-col justify-center items-center w-9 h-9 border border-zinc-700 bg-zinc-900/80 rounded transition hover:border-white focus:outline-none"
    >
      <div className="flex flex-col items-center justify-center space-y-1.5">
        <span
          className={`w-4 h-0.5 bg-white transition-all duration-300 ${
            click ? "rotate-45 translate-y-2" : ""
          }`}
        />
        <span
          className={`w-4 h-0.5 bg-white transition-all duration-300 ${
            click ? "opacity-0" : "opacity-100"
          }`}
        />
        <span
          className={`w-4 h-0.5 bg-white transition-all duration-300 ${
            click ? "-rotate-45 -translate-y-2" : ""
          }`}
        />
      </div>
    </button>
  );
}
