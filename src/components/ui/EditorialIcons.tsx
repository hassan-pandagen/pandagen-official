import type { ComponentType, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number | string };
export type EditorialIcon = ComponentType<IconProps>;

// Drawn on a 48-unit grid. Individual viewports allow for optical centring
// and give wide or tall illustrations room around their painted edges.
function drawing(outline: string, wash?: string, detail?: string, viewport = "0 0 48 48"): EditorialIcon {
  function EditorialDrawing({ size = 44, ...props }: IconProps) {
    return (
      <svg
        width={size}
        height={size}
        viewBox={viewport}
        fill="none"
        stroke="currentColor"
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
        data-editorial-icon=""
        {...props}
      >
        {wash && <path d={wash} fill="currentColor" fillOpacity={0.15} stroke="none" />}
        <path d={outline} />
        {detail && <path d={detail} strokeWidth={1.15} />}
      </svg>
    );
  }
  return EditorialDrawing;
}

export const TestTube2 = drawing(
  "M25 3.2 43.9 18 M29 6.3 11.7 28.4A7 7 0 0 0 22.7 37L40 14.9 M18.5 19.7 29.5 28.3",
  "M18.5 19.7 29.5 28.3 22.7 37A7 7 0 0 1 11.7 28.4Z",
  "M26 12.8l3.4 2.6 M23.1 16.6l3.4 2.6 M15.5 24l3.4 2.6",
  "5 -0.5 44 44",
);
export const Gauge = drawing(
  "M9 39A20 20 0 1 1 39 39Z M9 26h4 M13.5 15.5l3 3 M24 10v4 M34.5 15.5l-3 3 M39 26h-4 M27 26l7-5 M24 24.5a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z M16 35h16",
  "M8 26A16 16 0 0 1 24 10v4A12 12 0 0 0 12 26Z",
  undefined,
  "-0.5 -2 49 49",
);
export const Repeat2 = drawing(
  "M6 17A19.5 19.5 0 0 1 42 17 M42 8v9h-8 M42 31A19.5 19.5 0 0 1 6 31 M6 40v-9h8 M16.5 24l5.5 5.5L31 20",
  "M42 8v9h-8Z M6 40v-9h8Z",
  undefined,
  "1 1 46 46",
);

export const Activity = drawing("M5 36h38 M7 10v26 M9 28h8l5-14 6 19 5-12 4 7h5", "M9 28h8l5-14 6 19 5-12 4 7h5v8H9Z", "M11 13h5m-5 6h5m15-6h9 M12 40h23");
export const BarChart3 = drawing("M5 6v35h38 M11 32V21h7v15h-7Z M23 36V13h7v23Z M35 36V6h7v30Z", "M11 21h7v15h-7ZM35 6h7v30h-7Z", "M24 18h5m-5 5h5m-5 5h5");
export const ChartNoAxesCombined = drawing("M6 40h37 M11 40V27h7v13 M23 40V21h7v19 M35 40V13h7v27 M6 21l12-8 10 2L42 5 M35 5h7v7", "M11 27h7v13h-7ZM35 13h7v27h-7Z", "M24 26h5m-5 5h5", "2 0 45 45");
export const TrendingDown = drawing("M5 9v32h38 M8 15l12 3 9 10 13 8 M34 36h8v-8", "M8 15l12 3 9 10 13 8v5H8Z", "M11 25h5m-5 5h10m-10 5h15");
export const TrendingUp = drawing("M5 9v32h38 M8 31l12-9 9 3 13-17 M34 8h8v8", "M8 31l12-9 9 3 13-17v33H8Z", "M11 36h25 M24 31h8");

export const Search = drawing("M7 19a13 13 0 1 1 26 0 13 13 0 0 1-26 0Z M30 29l12 12-4 4-12-12", "M30 29l12 12-4 4-12-12Z", "M12 19a8 8 0 0 1 8-8 M13 23l3 3", "1 2 47 47");
export const SearchCheck = drawing("M7 19a13 13 0 1 1 26 0 13 13 0 0 1-26 0Z M30 29l12 12-4 4-12-12 M14 19l5 5 8-11", "M30 29l12 12-4 4-12-12Z", "M10 15a10 10 0 0 1 8-6", "1 2 47 47");
export const FileSearch = drawing("M7 4h19l9 9v5 M7 4v39h19 M26 4v10h9 M26 28a7.5 7.5 0 1 0 15 0 7.5 7.5 0 0 0-15 0Z M39 34l6 8 M13 13h8 M13 20h8 M13 27h6", "M26 4v10h9Z", "M13 35h7", "2.5 0 47 47");
export const PackageSearch = drawing("M5 15 23 6l18 9v6 M5 15v20l18 8 3-1 M5 15l18 9 18-9 M23 24v19 M14 10.5l18 9 M29 30a7 7 0 1 0 14 0 7 7 0 0 0-14 0Z M41 35l4 7", "M5 15l18 9v19L5 35Z", "M9 28l10 5", "0.5 0 49 49");
export const Eye = drawing("M4 25C13 12 35 12 44 25 35 38 13 38 4 25Z M24 16a9 9 0 1 1 0 18 9 9 0 0 1 0-18Z M24 21.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z M9 13l3 4 M24 8v4 M39 13l-3 4", "M24 16a9 9 0 1 1 0 18Z", undefined, "-0.5 -3 49 49");
export const Microscope = drawing("M19 5l10 4-3 7-10-4Z M18 13 10 31l9 4 8-19 M12 32l-2 5 M28 17C41 19 42 34 32 39H17 M13 39h21 M5 43h38 M30 24c6 2 6 9 1 12", "M18 13 10 31l4 2 8-18Z M19 5l10 4-3 7-10-4Z", "M16 20l4 2 M14 25l4 2");

const file = "M9 4h21l9 10v30H9Z M30 4v11h9";
const fileFold = "M30 4v11h9Z";
export const FileText = drawing(file + " M15 21h18 M15 27h18 M15 33h12", fileFold, "M15 10h9 M15 13h7 M15 38h16");
export const FileCheck2 = drawing(file + " M15 21h17 M15 27h9 M20 35l5 5 11-14", fileFold, "M15 10h9 M15 13h7");
export const FileCode2 = drawing(file + " M20 24l-6 5 6 5 M28 24l6 5-6 5 M26 21l-4 16", fileFold, "M15 10h9 M15 13h7");
export const FileInput = drawing("M23 4h10l8 10v30H12V26 M33 4v11h8 M4 20h25 M22 13l7 7-7 7 M19 34h15 M19 39h10", "M33 4v11h8Z", "M9 12h8 M9 29h4", "-2 -0.5 49 49");
export const FilePenLine = drawing("M8 5h22l8 9v3 M8 5v38h30V33 M30 5v10h8 M15 21h12 M15 27h6 M23 36l3-8L40 14l5 5-14 14Z M36 18l5 5", "M30 5v10h8Z M23 36l3-8 5 5Z", "M14 36h4", "3.5 1 46 46");
export const ClipboardCheck = drawing("M14 8H8v36h32V8h-6 M18 4h12v4h4v7H14V8h4Z M15 22h17 M15 29h9 M20 35l5 5 10-12", "M18 4h12v4h4v7H14V8h4Z", "M12 18v22");
export const ClipboardList = drawing("M14 8H8v36h32V8h-6 M18 4h12v4h4v7H14V8h4Z M15 22h3m5 0h10 M15 29h3m5 0h10 M15 36h3m5 0h10", "M18 4h12v4h4v7H14V8h4Z", "M12 18v22");
export const ListChecks = drawing("M7 6h34v36H7Z M12 15l3 3 5-6 M25 15h10 M12 25l3 3 5-6 M25 25h10 M12 35l3 3 5-6 M25 35h10", "M7 6h34v4H7Z", undefined, "2 2 44 44");
export const Archive = drawing("M6 13h36v8H6Z M9 21v22h30V21 M17 28h14v5H17Z M10 13l4-8h20l4 8", "M6 13h36v8H6Z", "M13 38h22 M17 8h14");

export const Database = drawing("M7 12C7 3 41 3 41 12v24c0 9-34 9-34 0Z M7 12c0 9 34 9 34 0 M7 24c0 9 34 9 34 0", "M7 12c0 9 34 9 34 0v12c0 9-34 9-34 0Z", "M12 22l5 2m-5 10 5 2 M32 23l4-1m-4 13 4-1");
export const DatabaseBackup = drawing("M5 11C5 3 34 3 34 11v10 M5 11c0 8 29 8 29 0 M5 22c0 6 12 8 20 5 M5 11v24c0 5 8 7 15 7 M30 32a8 8 0 1 1-1 10 M30 24v8h8", "M5 11c0 8 29 8 29 0v10c-2 6-29 8-29 1Z", "M10 22l4 2m-4 10 4 2", "0 1 49 49");
export const DatabaseZap = drawing("M5 11C5 3 34 3 34 11v10 M5 11c0 8 29 8 29 0 M5 11v24c0 6 9 8 17 7 M5 23c0 5 10 8 19 6 M37 21 25 35h9l-2 10 12-16h-9Z", "M37 21 25 35h9l-2 10 12-16h-9Z", "M10 22l4 2m-4 10 4 2", "0 0.5 49 49");
export const Server = drawing("M6 6h36v11H6Z M6 20h36v11H6Z M6 34h36v10H6Z M11 11h2m-2 14h2m-2 14h2 M24 11h12 M24 25h12 M24 39h12", "M6 6h36v5H6Z M6 20h36v5H6Z M6 34h36v5H6Z", "M16 11h2 M16 25h2 M16 39h2");

export const ShieldCheck = drawing("M24 5c6 6 15 7 18 8v11c-1 10-7 16-18 21C13 40 7 34 6 24V13c5-1 12-3 18-8Z M15 24l6 7 13-15", "M24 5v40C13 40 7 34 6 24V13c5-1 12-3 18-8Z", "M10 17v8c1 6 3 10 8 14", "-0.5 0.5 49 49");
export const ShieldAlert = drawing("M24 5c6 6 15 7 18 8v11c-1 10-7 16-18 21C13 40 7 34 6 24V13c5-1 12-3 18-8Z M24 17v11 M24 34v1", "M24 5v40C13 40 7 34 6 24V13c5-1 12-3 18-8Z", "M10 17v8c1 6 3 10 8 14", "-0.5 0.5 49 49");
export const AlertTriangle = drawing("M24 5 45 42H3Z M24 18v12 M24 35v1", "M24 5 3 42h9l16-30Z", "M10 38h8 M13 33l7-12", "-1.5 -2 51 51");
export const CheckCircle2 = drawing("M43 22A19 19 0 1 1 32 7 M15 24l7 7L42 10", "M8 19a17 17 0 0 0 16 22v-4a13 13 0 0 1-12-17Z");
export const KeyRound = drawing("M8 18a11 11 0 1 1 20 6L43 38v6h-8v-5h-6v-6l-8-8A11 11 0 0 1 8 18Z M12 15a4 4 0 1 0 8 0 4 4 0 0 0-8 0Z", "M21 25l22 19v-6L28 24Z", "M9 22l4 3 M28 32l9 9", "3 3 45 45");

export const Calculator = drawing("M8 4h32v40H8Z M13 9h22v10H13Z M13 24h5v5h-5Z M22 24h5v5h-5Z M31 24h4v14h-4Z M13 33h5v5h-5Z M22 33h5v5h-5Z", "M13 9h22v10H13Z M31 24h4v14h-4Z", "M16 12h10 M31 13h1");
export const CircleDollarSign = drawing("M24 4a20 20 0 1 0 0 40 20 20 0 0 0 0-40Z M30 14c-8-5-17 2-10 9l8 3c7 5-1 13-11 8 M24 9v30", "M24 4a20 20 0 0 0 0 40v-5a15 15 0 0 1 0-30Z", "M9 22v4 M12 13l3-3 M12 35l3 3");
export const BadgeDollarSign = CircleDollarSign;
export const CreditCard = drawing("M4 10h40v28H4Z M4 17h40 M4 23h40 M10 30h9 M10 34h14 M32 30h6v4h-6Z", "M4 17h40v6H4Z", "M8 13h16 M28 13h10");
export const Wallet = drawing("M5 13 36 6l3 9 M5 15h36v28H5Z M41 24H28a5 5 0 0 0 0 10h13 M29 29h1", "M5 15h36v5H5Z M28 24h13v10H28a5 5 0 0 1 0-10Z", "M10 39h26 M10 23v10");
const receipt = "M10 4l4 3 5-3 5 3 5-3 5 3 4-3v40l-4-3-5 3-5-3-5 3-5-3-4 3Z";
export const Receipt = drawing(receipt + " M16 14h16 M16 21h16 M16 28h9 M16 35h16", "M10 4l4 3 5-3 5 3 5-3 5 3 4-3v7H10Z", "M29 27h3m-3 3h3");
export const ReceiptText = Receipt;
export const Scale = drawing("M24 7v31 M8 13h32 M11 13 4 29h14Z M37 13l-7 16h14Z M4 29q7 10 14 0 M30 29q7 10 14 0 M13 43h22l-4-5H17Z M24 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z", "M4 29q7 10 14 0Z M30 29q7 10 14 0Z M17 38h14l4 5H13Z");

export const Boxes = drawing("m5 22 11-6 11 6v14l-11 6-11-6Z M5 22l11 6 11-6 M16 28v14 M21 13l11-7 11 7v14l-11 6-5-3 M21 13l11 6 11-6 M32 19v14", "M5 22l11 6v14L5 36Z M32 19l11-6v14l-11 6Z", "M9 31l3 2m22-10 5-3");
export const PackageCheck = drawing("M5 15 23 6l18 9v10 M5 15v21l18 8 3-2 M5 15l18 9 18-9 M23 24v20 M14 10.5l18 9 M29 35l5 5 11-12", "M5 15l18 9v20L5 36Z", "M10 28l8 4", "0.5 0.5 49 49");
export const Blocks = drawing("M5 6h17v17H5Z M26 6h17v17H26Z M5 27h17v17H5Z M28 30l13-3 3 14-13 3Z", "M5 6h17v17H5Z M28 30l13-3 3 14-13 3Z", "M9 10h9m-9 4h5 M30 10h9 M9 31h9");
export const Layers3 = drawing("m4 15 20-11 20 11-20 11Z M4 24l20 11 20-11 M4 33l20 11 20-11", "m4 15 20-11 20 11-20 11Z", "M15 15l9-5 9 5 M11 30l13 7");
export const Layers = Layers3;
export const ShoppingBag = drawing("M9 16h30l4 28H5Z M15 16v-5a9 9 0 0 1 18 0v5 M15 21h1m16 0h1", "M9 16h7l-3 28H5Z", "M36 24l2 15 M10 40h24", "-1.5 -2.5 51 51");
export const ShoppingCart = drawing("M3 6h7l7 26h22l6-20H12 M17 32l-3 5h25 M17 43a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z M36 43a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z", "M12 12h33l-6 20H17Z", "M21 17l3 11 M30 17v11 M38 17l-3 11", "-1.5 -1 51 51");
export const Store = drawing("M7 20v23h34V20 M4 20l6-13h28l6 13 M4 20q5 8 10 0 5 8 10 0 5 8 10 0 5 8 10 0 M17 7l-3 13 M31 7l3 13 M24 7v13 M13 30h10v13 M28 30h8v8h-8Z", "M10 7h7l-3 13H4Z M24 7h7l3 13H24Z", "M10 27h28 M30 33h4");

const calendar = "M6 9h36v35H6Z M6 18h36 M15 4v10 M33 4v10";
export const CalendarDays = drawing(calendar + " M13 25h4m5 0h4m5 0h4 M13 32h4m5 0h4 M30 29h6v6h-6Z M13 39h4m5 0h4", "M6 9h36v9H6Z M30 29h6v6h-6Z");
export const CalendarClock = drawing("M6 9h36v17 M6 9v35h17 M6 18h36 M15 4v10 M33 4v10 M13 25h4m5 0h4 M13 32h4 M34 25a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z M34 29v6l5 3", "M6 9h36v9H6Z", "M11 21v20", "0 -0.5 50 50");
export const Clock = drawing("M24 5a19 19 0 1 0 0 38 19 19 0 0 0 0-38Z M24 9v4 M24 35v4 M9 24h4 M35 24h4 M24 14v11l9 5", "M24 5a19 19 0 0 0 0 38v-5a14 14 0 0 1 0-28Z", "M11 15l3 2 M15 11l2 3 M11 33l3-2");
export const BellRing = drawing("M12 21c0-8 5-12 12-12s12 4 12 12v7l5 8H7l5-8Z M19 40q5 9 10 0 M24 4v5 M5 15l3-5 M40 10l3 5 M3 23h4m34 0h4", "M12 21c0-8 5-12 12-12v27H7l5-8Z", "M16 24v-3q0-7 6-8 M13 32h10", "-1.5 -1 51 51");
export const Mail = drawing("M4 12h40v29H4Z M4 12l20 18 20-18 M4 41l15-15 M44 41 29 26", "M4 12h40L24 30Z", "M11 8h26");
export const MessageSquareText = drawing("M5 8h38v28H22l-12 9v-9H5Z M12 16h24 M12 23h24 M12 30h15", "M5 8h38v5H5Z M10 36h12l-12 9Z", "M8 13v18", "1 3.5 46 46");

export const Workflow = drawing("M5 5h15v13H5Z M28 30h15v13H28Z M28 5h15v13H28Z M20 11.5h8 M12.5 18v18h13 M21 31.5l4.5 4.5-4.5 4.5 M35.5 18v12", "M5 5h15v13H5Z M28 30h15v13H28Z", "M9 9h7m-7 4h7 M32 34h7m-7 4h7");
export const Route = drawing("M10 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z M15 12h16a8.5 8.5 0 0 1 0 17H17a5.5 5.5 0 0 0 0 11h19 M31 35l5 5-5 5", "M10 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z", undefined, "-0.5 3 46 46");
export const Waypoints = drawing("M9 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z M39 18a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z M9 33a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z M13.6 12 34.4 21 M34.6 25.5 13.5 35.7 M9 15v18", "M9 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z M39 18a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z");
export const Network = drawing("M17 5h14v11H17Z M5 32h14v11H5Z M29 32h14v11H29Z M24 16v8 M12 32v-8h24v8", "M17 5h14v11H17Z M5 32h14v11H5Z", "M21 9h6 M9 36h6 M33 36h6");
export const GitPullRequest = drawing("M11 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z M11 33a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z M37 33a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z M11 15v18 M37 33V20q0-10-13-10h-4 M25 5l-5 5 5 5", "M11 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z M37 33a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z");
export const GitBranch = drawing("M11 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z M11 33a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z M37 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z M11 15v18 M37 15v5q0 8-13 8H11", "M37 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z M11 33a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z");
export const ArrowRightLeft = drawing("M5 14h35 M32 5l9 9-9 9 M43 34H8 M16 25l-9 9 9 9", "M32 5l9 9-9 9Z M16 25l-9 9 9 9Z", "M5 10h18 M43 38H25");
export const Link2 = drawing("M22 15l7-7a10 10 0 0 1 14 14l-7 7a10 10 0 0 1-14 0 M26 33l-7 7A10 10 0 0 1 5 26l7-7a10 10 0 0 1 14 0 M16 32l16-16", "M29 8a10 10 0 0 1 14 14l-7 7 3-9q3-8-5-8Z", "M8 29q-3 8 5 10 M35 9l4 2", "-1.5 -1.5 51 51");
export const Split = drawing("M7 24h11q7 0 7-8V9h16 M25 24v10q0 5 8 5h8 M34 2l8 7-8 7 M34 32l8 7-8 7", "M34 2l8 7-8 7Z M34 32l8 7-8 7Z", "M7 19h9 M7 29h9", "-2 -2.5 53 53");
export const RefreshCcw = drawing("M6 17A19.5 19.5 0 0 1 42 17 M42 8v9h-8 M42 31A19.5 19.5 0 0 1 6 31 M6 40v-9h8", "M42 8v9h-8Z M6 40v-9h8Z", undefined, "1 1 46 46");

export const Code2 = drawing("M4 8h40v32H4Z M4 15h40 M18 21l-7 6 7 6 M30 21l7 6-7 6 M26 19l-4 16", "M4 8h40v7H4Z", "M8 11h2m3 0h2m3 0h2 M9 36h8");
export const Braces = drawing("M18 5h-4q-5 0-5 6v7q0 6-6 6 6 0 6 6v7q0 6 5 6h4 M30 5h4q5 0 5 6v7q0 6 6 6-6 0-6 6v7q0 6-5 6h-4 M20 24h1m5 0h1", "M9 12h4v7q0 5-4 5-3-2-6 0 6 0 6-6Z", "M15 12v5 M33 31v5", "-1.5 -1.5 51 51");
export const LayoutTemplate = drawing("M5 5h38v38H5Z M5 13h38 M11 20h26v9H11Z M11 34h11v5H11Z M26 34h11v5H26Z", "M5 5h38v8H5Z M11 20h26v9H11Z", "M9 9h2m3 0h2m3 0h2 M14 24h12");
export const PanelsTopLeft = drawing("M5 6h38v37H5Z M5 14h38 M16 14v29 M22 20h15v9H22Z M22 34h15 M22 38h9", "M5 14h11v29H5Z M22 20h15v9H22Z", "M9 10h2m3 0h2 M8 20h5m-5 5h5m-5 5h5");
export const ImageIcon = drawing("M5 7h38v36H5Z M5 36l12-13 9 9 6-6 11 13 M12 18a4 4 0 1 0 8 0 4 4 0 0 0-8 0Z", "M5 36l12-13 9 9 6-6 11 13v4H5Z", "M9 11h7 M14 32l3-3 M32 34l4 4");
export const Type = drawing("M7 9h34v9 M7 18V9 M21 9v27l-5 4h16l-5-4V9 M7 44h34", "M21 9h6v27l5 4H16l5-4Z", "M8 5h32");
export const Pencil = drawing("M6 42l4-11L34 7l8 8-24 24Z M29 12l8 8 M10 31l8 8 M6 42h26", "M6 42l4-11 8 8Z M29 12l5-5 8 8-5 5Z", "M15 31l18-18 M34 42h9", "2 2 45 45");

export const MousePointer2 = drawing("M10 5l31 24-14 2 6 12-7 3-6-13-10 10Z", "M10 5l10 28-10 10Z", undefined, "0.5 0.5 50 50");
export const MousePointerClick = drawing("M17 15l25 18-12 2 4 8-6 3-5-10-6 7Z M8 5l5 6 M20 4v6 M4 17h7 M30 6l-5 6 M4 28l7-5", "M17 15l6 21-6 7Z", undefined, "-2.5 -0.5 51 51");
export const Bot = drawing("M8 16h32v23H8Z M24 16V8 M21 5a3 3 0 1 0 6 0 3 3 0 0 0-6 0Z M8 23H4v9h4 M40 23h4v9h-4 M15 23h5v6h-5Z M28 23h5v6h-5Z M19 34h10", "M8 16h32v5H8Z M15 23h5v6h-5Z M28 23h5v6h-5Z", "M12 35v-5 M36 35v-5", "-0.5 -4 49 49");
export const Sparkles = drawing("M24 4c0 12 5 17 17 19-12 1-17 6-17 19-1-13-6-18-18-19C18 21 23 16 24 4Z M8 4v9 M3 9h10 M40 34v10 M35 39h10", "M24 4v38C23 29 18 24 6 23 18 21 23 16 24 4Z", "M14 15l4 4 M30 28l3 3", "-1.5 -1.5 51 51");
export const PlugZap = drawing("M11 5v11 M23 5v11 M5 16h24v8q0 11-12 11T5 24v-8 M17 35v9 M38 21 29 33h8l-3 12 11-16h-8Z", "M5 16h24v6H5Z M38 21 29 33h8l-3 12 11-16h-8Z", undefined, "0.5 0.5 49 49");
export const Cable = drawing("M4 5h12v13H4Z M8 1v4 M12 1v4 M10 18v12q0 13 14 13t14-13v-6 M32 11h12v13H32Z M36 7v4 M40 7v4", "M4 5h12v6H4Z M32 11h12v6H32Z", "M8 21v8 M14 34q1 4 6 5", "-1.5 -3.5 51 51");
export const RadioTower = drawing("M24 13a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z M24 21l-13 23 M24 21l13 23 M16 35h16 M19.5 29h9 M14 9a13 13 0 0 0 0 16 M34 9a13 13 0 0 1 0 16 M8 5a19 19 0 0 0 0 24 M40 5a19 19 0 0 1 0 24", "M24 21 11 44h6Z");
export const Rocket = drawing("M18 32 11 25C17 11 30 5 43 5c0 13-6 26-20 32Z M11 25l-6-2 9-9 8-1 M23 37l2 6 9-9 1-8 M31 12a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z M15 35l-9 9 M9 32l-5 5 M19 39l-5 5", "M18 32 11 25C17 11 30 5 43 5L18 32Z");
export const Wrench = drawing("M31 5c-8-2-15 5-13 13L5 32a6 6 0 0 0 9 9l14-14c8 2 15-4 15-12l-8 7-8-8Z M10 35l3 3", "M18 18 5 32a6 6 0 0 0 9 9l14-14Z", "M16 28l-6 6 M21 23l-3 3", "-1 -0.5 48 48");

export const Globe2 = drawing("M24 4a20 20 0 1 0 0 40 20 20 0 0 0 0-40Z M24 4c-13 10-13 30 0 40 13-10 13-30 0-40Z M4 24h40 M9 12q15 8 30 0 M9 36q15-8 30 0", "M24 4c-13 10-13 30 0 40Z");
export const Building2 = drawing("M7 43V10l16-6v39 M23 13h18v30 M4 43h40 M12 15l6-2 M12 22l6-2 M12 29l6-2 M12 36l6-2 M29 19h7m-7 7h7m-7 7h7 M29 43v-5h7v5", "M7 10l16-6v39H7Z", "M10 12v27 M26 16v21");
export const GraduationCap = drawing("m3 16 21-11 21 11-21 11Z M12 21v12q12 11 24 0V21 M43 17v18 M41 35h4v7h-4Z", "M3 16 24 27l21-11-21 4Z", "M15 28v4q9 7 17 1", "-1.5 -2 51 51");
export const Handshake = drawing("M3 17l8-8 8 6-8 10Z M45 17l-8-8-8 6 8 10Z M19 15l4-3q2-1 6 3 M29 15l-6 1-5 5q-2 2 0 4t4 0l4-4 10 9q2 2 0 4l-6 5q-2 2-5 0l-9-7-5-7 M37 25l-2 4 M21 31l9 8 M25 28l9 8", "M3 17l8-8 8 6-8 10Z M45 17l-8-8-8 6 8 10Z", undefined, "-1.5 -1 51 51");
export const UserRound = drawing("M24 5a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z M6 43v-5q0-12 18-12t18 12v5Z", "M6 43v-5q0-12 18-12v17Z", "M14 37v6 M24 9q-5 1-5 6");
export const UserRoundCog = drawing("M18 5a8 8 0 1 0 0 16 8 8 0 0 0 0-16Z M5 42v-5q0-12 13-12 4 0 7 2 M5 42h16 M32 29l2-4h5l2 4 4 2v5l-4 2-2 4h-5l-2-4-4-2v-5Z M36.5 30.5a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z", "M5 42v-5q0-12 13-12v17Z", "M12 10q-2 2-2 5", "0.5 -1 49 49");
export const Users = drawing("M17 6a8 8 0 1 0 0 16 8 8 0 0 0 0-16Z M5 42v-6q0-10 12-10t12 10v6Z M31 7a7 7 0 1 1 0 14 M32 26q12 0 12 11v5H33", "M5 42v-6q0-10 12-10v16Z", "M11 36v6 M14 10q-3 2-3 5");
export const Accessibility = drawing("M24 4a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z M5 19l19 4 19-4 M19 22l-1 9-7 13h6l7-10 7 10h6l-7-13-1-9", "M19 22l-1 9-7 13h6l7-10 7 10h6l-7-13-1-9Z", "M8 16l6 1 M34 17l6-1");
export const LifeBuoy = drawing("M24 4a20 20 0 1 0 0 40 20 20 0 0 0 0-40Z M24 15a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z M10 10l8 8 M30 18l8-8 M10 38l8-8 M30 30l8 8", "M10 10l8 8a9 9 0 0 0 0 12l-8 8a20 20 0 0 1 0-28Z M38 10l-8 8a9 9 0 0 1 0 12l8 8a20 20 0 0 0 0-28Z", "M21 8h6 M21 40h6");

