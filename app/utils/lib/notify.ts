/** Minimal typed interface for the global Notify helper (e.g. from a UI plugin). */
interface NotifyService {
  success(message?: string): void;
  error(message?: string): void;
}

declare const Notify: NotifyService | undefined;

export const notifySuccess = (message?: string): void => {
  if (typeof Notify !== "undefined") Notify.success(message);
};

export const notifyError = (message?: string): void => {
  if (typeof Notify !== "undefined") Notify.error(message);
};
