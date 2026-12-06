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
        <div className="flex items-stretch rounded-(--address-radius) border border-charcoal/30 bg-white [--address-radius:8px]">
            <code className="my-auto min-w-0 flex-1 select-all break-all px-3 py-2 font-mono text-xs leading-5 text-charcoal sm:text-sm">{value}</code>
            <button
                type="button"
                onClick={copy}
                className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-r-[max(0px,calc(var(--address-radius)_-_1px))] border-l border-charcoal/30 px-3 text-sm font-medium text-charcoal transition-[color,scale] duration-150 ease-out hover:text-cognac active:scale-[.97] motion-reduce:transition-none"
            >
                {copied ? <Check size={16} strokeWidth={1.5} aria-hidden="true" /> : <Copy size={16} strokeWidth={1.5} aria-hidden="true" />}
                <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
            </button>
        </div>
    );
}
