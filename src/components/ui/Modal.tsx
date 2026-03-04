import {
  useEffect,
  useRef,
  type ReactNode,
  type KeyboardEvent,
  type MouseEvent
} from "react";

export interface ModalProps {
  isOpen: boolean;
  title: string;
  children: ReactNode;
  onClose: () => void;
}

export function Modal({ isOpen, title, children, onClose }: ModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const previousActive = document.activeElement as HTMLElement | null;
    dialogRef.current?.focus();
    return () => {
      previousActive?.focus();
    };
  }, [isOpen]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.stopPropagation();
      onClose();
    }
  };

  const handleOverlayClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/50 px-4 py-6 backdrop-blur"
      onClick={handleOverlayClick}
      aria-modal="true"
      role="dialog"
      aria-labelledby="modal-title"
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        onKeyDown={handleKeyDown}
        className="fintrack-card w-full max-w-md border border-slate-200/80 p-5 outline-none dark:border-slate-700/80"
      >
        <div className="mb-3 flex items-center justify-between">
          <h2
            id="modal-title"
            className="text-sm font-semibold text-slate-900 dark:text-slate-50"
          >
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1 text-xs text-slate-400 hover:bg-slate-100 hover:text-slate-600 fintrack-focus dark:hover:bg-slate-800"
            aria-label="Close"
          >
            ✕
          </button>
        </div>
        <div className="text-sm text-slate-700 dark:text-slate-200">
          {children}
        </div>
      </div>
    </div>
  );
}

