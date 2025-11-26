export default function DashboardPage() {
    return (
      <main className="min-h-screen bg-slate-950 text-slate-50 px-4 py-10">
        <div className="max-w-5xl mx-auto space-y-6">
          <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-sky-400">
                Dashboard
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold mt-1">
                لوحة التحكم
              </h1>
              <p className="text-slate-300 text-sm mt-1">
                هنا هتتابع تقدّمك، الكورسات، والطلاب في النسخة الكاملة من المنصة.
              </p>
            </div>
            <button className="px-4 py-2 rounded-full bg-sky-500 hover:bg-sky-400 text-xs sm:text-sm font-medium">
              إضافة كورس جديد
            </button>
          </header>
  
          <section className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
              <p className="text-xs text-slate-400">إجمالي الكورسات</p>
              <p className="text-2xl font-bold mt-1">3</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
              <p className="text-xs text-slate-400">الطلاب النشِطين</p>
              <p className="text-2xl font-bold mt-1">12</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
              <p className="text-xs text-slate-400">ساعات المحتوى</p>
              <p className="text-2xl font-bold mt-1">8</p>
            </div>
          </section>
        </div>
      </main>
    );
  }
  