import logoImg from "@/imports/confluencelogo.png";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
}

export function Logo({ size = "md", showTagline = false }: LogoProps) {
  const sizes = {
    sm: { container: "w-8 h-8", text: "text-sm", tagline: "text-[8px]" },
    md: { container: "w-12 h-12", text: "text-xl", tagline: "text-[10px]" },
    lg: { container: "w-16 h-16", text: "text-3xl", tagline: "text-xs" },
  };

  const { container, text, tagline: taglineSize } = sizes[size];

  return (
    <div className="flex flex-col items-center">
      <div className="flex items-center gap-2">
        {/* Logo Image */}
        <img src={logoImg} alt="Confluence Ride" className={container} />

        {/* Logo Text (optional for larger sizes) */}
        {(size === "md" || size === "lg") && (
          <div className="flex flex-col leading-none">
            <div className={`${text} font-bold tracking-tight`}>
              <span className="text-[#1e3a8a]">Confluence</span>
              <span className="text-[#16a34a]">Ride</span>
            </div>
            {showTagline && (
              <div className={`${taglineSize} text-gray-600 tracking-wider uppercase mt-0.5 flex items-center gap-1`}>
                <div className="w-2 h-px bg-[#16a34a]" />
                Ride the Confluence
                <div className="w-2 h-px bg-[#16a34a]" />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export function LogoIcon({ className = "w-10 h-10" }: { className?: string }) {
  return <img src={logoImg} alt="Confluence Ride" className={className} />;
}
