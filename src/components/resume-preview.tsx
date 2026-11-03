"use client";

import { ExternalLink, FileText, X } from "lucide-react";
import { useRef, useState, type MouseEvent } from "react";
import { profile } from "@/content/profile";
import { cn } from "./ui";

/**
 * "View resume" opens the PDF in a modal on desktop. Phones and tablets often
 * can't render a PDF inside a page, so there (and without JavaScript) the link
 * simply opens the PDF in the browser's own viewer in a new tab.
 */
export function ResumePreview({ className }: { className?: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  // The iframe is only created on first open, so the PDF isn't fetched up front.
  const [requested, setRequested] = useState(false);

  function open(event: MouseEvent<HTMLAnchorElement>) {
    if (!window.matchMedia("(min-width: 768px) and (pointer: fine)").matches) return;
    event.preventDefault();
    setRequested(true);
    dialogRef.current?.showModal();
  }

  function close() {
    dialogRef.current?.close();
  }

  return (
    <>
      <a href={profile.resume.href} target="_blank" rel="noopener" onClick={open} className={className}>
        <FileText aria-hidden="true" className="size-4" />
        View resume
      </a>

      <dialog
        ref={dialogRef}
        aria-labelledby="resume-preview-title"
        // Clicking the backdrop (the dialog element itself, outside the panel) closes it.
        onClick={(event) => event.target === event.currentTarget && close()}
        className="resume-dialog m-auto w-[min(60rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-border-strong bg-surface p-0 text-fg shadow-card backdrop:bg-black/60 backdrop:backdrop-blur-sm"
      >
        <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <h2 id="resume-preview-title" className="truncate font-semibold tracking-tight">
              Resume · {profile.name}
            </h2>
            <p className="font-mono text-[0.7rem] text-fg-subtle">{profile.resume.sizeLabel}</p>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <a
              href={profile.resume.href}
              target="_blank"
              rel="noopener"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg px-3 text-sm text-fg-muted transition-colors hover:bg-surface-2 hover:text-fg"
            >
              <ExternalLink aria-hidden="true" className="size-4" />
              Open in new tab
            </a>
            <button
              type="button"
              onClick={close}
              aria-label="Close resume preview"
              className="inline-flex size-9 items-center justify-center rounded-lg text-fg-muted transition-colors hover:bg-surface-2 hover:text-fg"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>
        </div>
        <div className={cn("h-[min(80vh,56rem)] bg-surface-2")}>
          {requested ? (
            <iframe
              src={`${profile.resume.href}#view=FitH`}
              title={`Resume of ${profile.name} (PDF)`}
              className="size-full"
            />
          ) : null}
        </div>
      </dialog>
    </>
  );
}
