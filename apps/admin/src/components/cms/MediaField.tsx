"use client";

type Props = {
  label: string;
  url?: string;
  onPick: () => void;
  onClear: () => void;
};

export function MediaField({ label, url, onPick, onClear }: Props) {
  return (
    <div>
      <span className="admin-label">{label}</span>
      <div className="overflow-hidden rounded-2xl border border-line bg-paper">
        {url ? (
          <img src={url} alt="" className="aspect-[16/9] w-full object-cover" />
        ) : (
          <div className="flex aspect-[16/9] items-center justify-center text-sm text-muted">
            تصویری انتخاب نشده
          </div>
        )}
        <div className="flex gap-2 border-t border-line p-3">
          <button type="button" className="btn-secondary" onClick={onPick}>
            {url ? "تغییر تصویر" : "انتخاب از رسانه"}
          </button>
          {url ? (
            <button type="button" className="btn-ghost" onClick={onClear}>
              حذف
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
