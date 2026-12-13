"use client";

// window.print() opens the print dialog, where "Save as PDF" is an option
export default function PrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 print:hidden"
    >
      Download / Print as PDF
    </button>
  );
}