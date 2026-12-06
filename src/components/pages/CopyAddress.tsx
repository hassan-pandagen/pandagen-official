"use client";

// The connector address with a copy button (/tools/website-cost-check).
import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopyAddress({ value }: { value: string }) {
    const [copied, setCopied] = useState(false);
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(value);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // Clipboard blocked: the address stays selectable on the page.
        }
    };
    return (
        <div className="flex items-stretch overflow-hidden rounded-xl border border-charcoal/15 bg-white">
            <code className="min-w-0 flex-1 select-all break-all px-4 py-3 font-mono text-sm text-charcoal">{value}</code>
            <button
                type="button"
                onClick={copy}
                className="inline-flex shrink-0 items-center gap-2 border-l border-charcoal/15 px-4 text-sm font-bold text-charcoal transition-[color,transform] duration-150 ease-out hover:text-cognac active:scale-[.97] motion-reduce:transition-none"
            >
                {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
            </button>
        </div>
    );
}
