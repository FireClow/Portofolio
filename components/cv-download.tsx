"use client";

import { Download } from "lucide-react";
import { useId, useRef } from "react";
import { Tx } from "@/components/tx";
import { useLocalized } from "@/components/use-language";
import { profile, ui } from "@/lib/content";

const cvOptions = [
  {
    href: profile.cvEnglish,
    filename: "Kenji-Lawrence-CV-English.pdf",
    label: "English",
    ariaLabel: ui.downloadEnglishCv,
  },
  {
    href: profile.cvIndonesia,
    filename: "Kenji-Lawrence-CV-Indonesia.pdf",
    label: "Bahasa Indonesia",
    ariaLabel: ui.downloadIndonesianCv,
  },
] as const;

type CvDownloadProps = {
  variant: "button" | "link";
};

function CvOption({
  option,
  onChoose,
}: {
  option: (typeof cvOptions)[number];
  onChoose: () => void;
}) {
  const ariaLabel = useLocalized(option.ariaLabel);

  return (
    <button type="button" className="btn btn-secondary" aria-label={ariaLabel} onClick={onChoose}>
      {option.label}
    </button>
  );
}

function downloadOriginalCv(href: string, filename: string) {
  const link = document.createElement("a");
  link.href = href;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

export function CvDownload({ variant }: CvDownloadProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();
  const closeLabel = useLocalized(ui.closeCv);

  function openDialog() {
    dialogRef.current?.showModal();
  }

  function closeDialog() {
    dialogRef.current?.close();
  }

  function chooseCv(href: string, filename: string) {
    downloadOriginalCv(href, filename);
    closeDialog();
  }

  const triggerClassName = variant === "button" ? "btn btn-secondary" : "link-quiet inline-flex items-center gap-2";

  return (
    <>
      <button type="button" className={triggerClassName} onClick={openDialog}>
        <Download size={16} strokeWidth={1.75} aria-hidden="true" />
        <Tx text={ui.downloadCv} />
      </button>
      <dialog
        ref={dialogRef}
        className="cv-dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        onClick={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          const inside =
            event.clientX >= rect.left &&
            event.clientX <= rect.right &&
            event.clientY >= rect.top &&
            event.clientY <= rect.bottom;
          if (!inside) closeDialog();
        }}
      >
        <h2 id={titleId} className="cv-dialog-title">
          <Tx text={ui.downloadCv} />
        </h2>
        <p id={descriptionId} className="cv-dialog-copy">
          <Tx text={ui.chooseCvLanguage} />
        </p>
        <div className="cv-dialog-actions">
          {cvOptions.map((option) => (
            <CvOption key={option.href} option={option} onChoose={() => chooseCv(option.href, option.filename)} />
          ))}
        </div>
        <div className="cv-dialog-footer">
          <button type="button" className="link-quiet" aria-label={closeLabel} onClick={closeDialog}>
            <Tx text={ui.cancel} />
          </button>
        </div>
      </dialog>
    </>
  );
}
