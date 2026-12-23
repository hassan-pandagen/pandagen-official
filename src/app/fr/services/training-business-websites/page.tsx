import LocaleDetail, { detailMetadata } from "@/components/i18n/LocaleDetail";

export const metadata = detailMetadata("fr", "training");

export default function Page() {
  return <LocaleDetail locale="fr" page="training" />;
}
