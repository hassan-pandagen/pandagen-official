import LocaleDetail, { detailMetadata } from "@/components/i18n/LocaleDetail";

export const metadata = detailMetadata("de", "registration");

export default function Page() {
  return <LocaleDetail locale="de" page="registration" />;
}
