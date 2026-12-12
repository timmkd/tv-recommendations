'use client';

/**
 * "Collapse all" for the report card. The platform rows are plain <details>
 * elements (server-rendered, uncontrolled), so this just closes every open one
 * inside the nearest [data-report-card] and brings the table top back into view.
 */
export default function CollapseAll() {
  return (
    <button
      type="button"
      onClick={(e) => {
        const card = e.currentTarget.closest('[data-report-card]');
        if (!card) return;
        card.querySelectorAll('details[open]').forEach((d) => d.removeAttribute('open'));
        const top = card.getBoundingClientRect().top;
        if (top < 70) window.scrollBy({ top: top - 70 });
      }}
      className="ml-3 normal-case tracking-normal text-[11px] text-blue-400 hover:underline cursor-pointer"
    >
      Collapse all
    </button>
  );
}
