import { AlertTriangle, X } from "lucide-react";

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  itemName?: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

function ConfirmDialog({
  isOpen,
  title,
  message,
  itemName,
  confirmText = "Remove",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 px-4 backdrop-blur-sm"
      onClick={onCancel}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        aria-describedby="confirm-message"
        onClick={(event) => event.stopPropagation()}
        className="relative w-full max-w-md rounded-3xl border border-white/60 bg-white/90 p-6 shadow-2xl backdrop-blur-2xl animate-in fade-in zoom-in-95 duration-200 dark:border-white/10 dark:bg-[#1b2921]/95"
      >
        {/* Close Button */}
        <button
          onClick={onCancel}
          aria-label="Close dialog"
          className="absolute right-4 top-4 rounded-full p-2 text-muted transition hover:bg-gray-100 hover:text-text dark:hover:bg-white/10"
        >
          <X size={19} />
        </button>

        {/* Warning Icon */}
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-100 text-red-600 dark:bg-red-500/10 dark:text-red-400">
          <AlertTriangle size={27} />
        </div>

        {/* Dialog Content */}
        <div className="mt-5">
          <h2 id="confirm-title" className="text-xl font-bold text-text">
            {title}
          </h2>

          <p id="confirm-message" className="mt-2 text-sm leading-6 text-muted">
            {message}
          </p>

          {itemName && (
            <div className="mt-3 rounded-xl border border-border bg-background/80 px-4 py-3">
              <p className="line-clamp-2 text-sm font-semibold text-text">
                {itemName}
              </p>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="mt-7 flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 rounded-xl border border-border bg-surface px-4 py-3 text-sm font-semibold text-text transition hover:bg-background"
          >
            {cancelText}
          </button>

          <button
            onClick={onConfirm}
            className="flex-1 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-red-600/20 transition hover:bg-red-700 active:scale-95"
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDialog;
