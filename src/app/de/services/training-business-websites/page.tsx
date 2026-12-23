import LocaleDetail, { detailMetadata } from "@/components/i18n/LocaleDetail";

export const metadata = detailMetadata("de", "training");

export default function Page() {
  return <LocaleDetail locale="de" page="training" />;
}
