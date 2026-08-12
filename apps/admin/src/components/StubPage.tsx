"use client";

export function StubPage({ title, description }: { title: string; description: string }) {
  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-2xl font-semibold text-ink">{title}</h1>
        <p className="mt-1 text-sm text-muted">{description}</p>
      </header>
      <div className="admin-card p-8 text-sm text-muted">
        این بخش به‌زودی فعال می‌شود. فعلاً فقط مسیر ناوبری آماده است.
      </div>
    </div>
  );
}
