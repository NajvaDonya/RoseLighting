"use client";

import { useEffect } from "react";

type Props = {
  when: boolean;
  message?: string;
};

export function UnsavedChangesGuard({
  when,
  message = "تغییرات ذخیره‌نشده دارید. آیا می‌خواهید خارج شوید؟",
}: Props) {
  useEffect(() => {
    if (!when) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = message;
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [when, message]);

  return null;
}
