export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 flex items-center justify-center px-4">
      <div className="max-w-2xl text-center space-y-6">
        <p className="text-sm uppercase tracking-[0.25em] text-sky-400">
          vabe-ai-course-with-Max
        </p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
          تعلّم بناء تطبيقات حديثة
          <br />
          باستخدام Next.js و&nbsp;الذكاء الاصطناعي
        </h1>
        <p className="text-slate-300 text-sm sm:text-base">
          هذا المشروع هو مساحة التدريب الخاصة بك لبناء منصة كورسات تفاعلية،
          مع واجهة حديثة، تكامل مع AI، وتجربة كاملة من الفكرة للنشر.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <button className="px-5 py-2.5 rounded-full bg-sky-500 hover:bg-sky-400 text-sm font-medium">
            ابدأ ببناء أول صفحة
          </button>
          <button className="px-5 py-2.5 rounded-full border border-slate-700 hover:border-slate-500 text-sm font-medium">
            شاهد خطة المشروع
          </button>
        </div>
      </div>
    </main>
  );
}
