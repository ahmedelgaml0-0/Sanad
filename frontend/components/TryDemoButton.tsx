"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import type { ButtonSize } from "@/components/ui/buttonStyles";
import { useStartDemo } from "@/hooks/auth/useStartDemo";

// Starts the demo on the spot. A button, not a link: it creates an account, which following a link should never do.
export function TryDemoButton({ size = "lg", describedBy }: { size?: ButtonSize; describedBy?: string }) {
  const [t, tc] = [useTranslations("auth"), useTranslations("common")];
  const { start, loading, errorKey } = useStartDemo();

  return (
    <>
      <Button type="button" variant="secondary" size={size} className="w-full" loading={loading} loadingLabel={t("demo.loading")} onClick={start} aria-describedby={describedBy}>
        {tc("tryDemo")}
      </Button>
      {errorKey && (
        <p role="alert" className="max-w-64 text-center text-sm text-danger">
          {t(`errors.${errorKey}`)}
        </p>
      )}
    </>
  );
}
