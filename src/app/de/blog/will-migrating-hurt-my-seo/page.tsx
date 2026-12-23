import LocaleDetail, { detailMetadata } from "@/components/i18n/LocaleDetail";

export const metadata = detailMetadata("de", "migration");

export default function Page() {
  return <LocaleDetail locale="de" page="migration" />;
}
