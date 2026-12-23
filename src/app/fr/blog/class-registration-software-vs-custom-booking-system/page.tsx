import LocaleDetail, { detailMetadata } from "@/components/i18n/LocaleDetail";

export const metadata = detailMetadata("fr", "registration");

export default function Page() {
  return <LocaleDetail locale="fr" page="registration" />;
}
