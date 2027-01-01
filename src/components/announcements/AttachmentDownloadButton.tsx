"use client";

import { Download } from "lucide-react";

interface AttachmentDownloadButtonProps {
  filename: string;
  label: string;
  title: string;
  body: string[];
}

export function AttachmentDownloadButton({
  filename,
  label,
  title,
  body,
}: AttachmentDownloadButtonProps) {
  const handleDownload = () => {
    const content = `${title}\n\n${body.join("\n\n")}\n\nAarohan Small Finance Bank\nAarohan Towers, Sector 17, Chandigarh – 160017\n`;
    const blob = new Blob([content], { type: "text/plain;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <button
      type="button"
      onClick={handleDownload}
      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-md border border-[#EAE8E6] bg-white text-[#252525] hover:border-[#DC3741] hover:text-[#DC3741] transition-colors cursor-pointer"
    >
      <Download className="w-4 h-4 shrink-0" />
      <span>{label}</span>
    </button>
  );
}
