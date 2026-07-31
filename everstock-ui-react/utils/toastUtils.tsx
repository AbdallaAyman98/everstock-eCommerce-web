import { toast } from 'react-toastify';

export function showComingSoonToast(
  message: string,
  toastId: string,
  icon = '🚧',
) {
  if (!toast.isActive(toastId)) {
    toast(message, {
      toastId,
      icon,
      position: 'top-center',
    });
  }
}