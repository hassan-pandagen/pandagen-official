// Medians from our own 44-store measurement (docs/research/datasets/headless-vs-theme-stores).
// Read from the dataset's summary so the page and the dataset can't disagree. Import this from
// server components only and pass it down as a prop: the JSON also holds every store's rows.
import dataset from "../../docs/research/datasets/headless-vs-theme-stores/dataset.json";

interface PageMedians { score: number; lcpSeconds: number }
interface StoreGroup { stores: number; home: PageMedians; product: PageMedians }
export interface StoreBenchmark { collectedLabel: string; theme: StoreGroup; headless: StoreGroup }

type RawGroup = { stores: number; home: { median_score: number; median_lab_lcp_s: number }; product: { median_score: number; median_lab_lcp_s: number } };

function group(raw: RawGroup): StoreGroup {
  const page = (p: RawGroup["home"]): PageMedians => ({ score: p.median_score, lcpSeconds: p.median_lab_lcp_s });
  return { stores: raw.stores, home: page(raw.home), product: page(raw.product) };
}

const summary = dataset.summary;

export const shopifyStoreBenchmark: StoreBenchmark = {
  collectedLabel: new Date(`${summary.collected}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }),
  theme: group(summary.theme),
  headless: group(summary.headless),
};
