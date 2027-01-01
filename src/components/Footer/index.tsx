import { useTranslations } from "next-intl";

export function Footer() {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border pb-20 md:pb-0">
      <div className="container-page py-8 text-center font-mono text-xs text-fg-subtle">
        <p>{t("rights", { year })}</p>
      </div>
    </footer>
  );
}
