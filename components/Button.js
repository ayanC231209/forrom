export default function Button({ children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative inline-flex min-h-14 items-center justify-center overflow-hidden rounded-full border border-white/70 bg-white/65 px-7 py-4 text-base font-semibold text-[#7d4357] shadow-[0_18px_50px_rgba(180,105,129,0.22)] backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:bg-white/85 hover:text-[#643447] focus:outline-none focus:ring-4 focus:ring-[#e7a8bc]/35 active:translate-y-0"
    >
      <span className="absolute inset-0 bg-gradient-to-r from-transparent via-[#f8c3d4]/35 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
      <span className="relative">{children}</span>
    </button>
  );
}
