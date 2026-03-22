"use client";
function Sk({ className = "" }: { className?: string }) {
  return <div className={`skeleton ${className}`} />;
}

export default function SkeletonDashboard() {
  return (
    <div className="space-y-4 animate-fade-in">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="card p-4">
            <Sk className="h-3 w-16 mb-3" />
            <Sk className="h-6 w-20 mb-1" />
            <Sk className="h-2 w-24" />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="space-y-4">
          <div className="card p-5">
            <div className="flex gap-3 mb-4">
              <Sk className="w-16 h-16 rounded-2xl" />
              <div className="flex-1 space-y-2">
                <Sk className="h-4 w-32" /><Sk className="h-3 w-20" />
              </div>
            </div>
            <Sk className="h-10 w-full rounded-xl" />
          </div>
        </div>
        <div className="card p-5 flex flex-col items-center gap-3">
          <Sk className="w-36 h-36 rounded-full" />
          <Sk className="h-6 w-20 rounded-full" />
          <Sk className="h-4 w-28" />
        </div>
        <div className="card p-5 space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex items-center gap-2">
              <Sk className="w-2.5 h-2.5 rounded-full" />
              <Sk className="h-3 w-20" />
              <Sk className="flex-1 h-1.5" />
              <Sk className="h-3 w-8" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
