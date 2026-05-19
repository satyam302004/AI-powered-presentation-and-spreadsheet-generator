"use client";

export default function HeroOrbit() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px]">
        <div className="absolute inset-0 rounded-full border border-volt/5 animate-[spin_30s_linear_infinite]" />
        <div
          className="absolute inset-[15%] rounded-full border border-aurora/5 animate-[spin_20s_linear_infinite_reverse]"
          style={{ animationDuration: "20s" }}
        />
        <div
          className="absolute inset-[30%] rounded-full border border-volt/10 animate-[spin_25s_linear_infinite]"
          style={{ animationDuration: "25s" }}
        />
        <div
          className="absolute w-3 h-3 bg-volt rounded-full blur-sm top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse-volt"
          style={{ animationDuration: "3s" }}
        />
        <div
          className="absolute w-2 h-2 bg-aurora rounded-full blur-sm bottom-[15%] right-[10%] animate-float"
          style={{ animationDuration: "5s" }}
        />
        <div
          className="absolute w-1.5 h-1.5 bg-ice rounded-full blur-sm top-[20%] left-[8%] animate-float"
          style={{ animationDuration: "7s" }}
        />
        <div
          className="absolute w-2 h-2 bg-plasma rounded-full blur-sm bottom-[25%] left-[12%] animate-float"
          style={{ animationDuration: "6s" }}
        />
      </div>
    </div>
  );
}
