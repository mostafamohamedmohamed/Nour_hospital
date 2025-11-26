const mockCourses = [
    {
      id: "next-ai-bootcamp",
      title: "Bootcamp: Next.js + AI",
      level: "متوسط",
      lessons: 24,
    },
    {
      id: "fullstack-vibe",
      title: "Full-Stack Vibe Apps",
      level: "متقدم",
      lessons: 30,
    },
    {
      id: "automation-studio",
      title: "Automation Studio with AI",
      level: "متوسط",
      lessons: 18,
    },
  ];
  
  export default function CoursesPage() {
    return (
      <main className="min-h-screen bg-slate-950 text-slate-50 px-4 py-10">
        <div className="max-w-5xl mx-auto space-y-6">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-sky-400">
              vabe-ai-course
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold mt-2">
              الكورسات المتاحة
            </h1>
            <p className="text-slate-300 text-sm mt-1">
              هنا هتدير وتعرض كل الكورسات اللي هتبنيها في المنصة.
            </p>
          </div>
  
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {mockCourses.map((course) => (
              <div
                key={course.id}
                className="rounded-xl border border-slate-800 bg-slate-900/40 p-4 hover:border-sky-500/70 transition-colors cursor-pointer"
              >
                <h2 className="font-semibold text-sm sm:text-base">
                  {course.title}
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  المستوى: {course.level}
                </p>
                <p className="text-xs text-slate-400">
                  عدد الدروس: {course.lessons}
                </p>
                <button className="mt-3 text-xs px-3 py-1.5 rounded-full bg-sky-500 hover:bg-sky-400 text-slate-950 font-medium">
                  فتح الكورس
                </button>
              </div>
            ))}
          </div>
        </div>
      </main>
    );
  }
  