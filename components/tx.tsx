import type { Localized } from "@/lib/content";

export function Tx({ text }: { text: Localized }) {
  if (text.en === text.id) return text.en;

  return (
    <>
      <span className="lang-en" lang="en">
        {text.en}
      </span>
      <span className="lang-id" lang="id">
        {text.id}
      </span>
    </>
  );
}
