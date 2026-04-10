import { createApp, h } from 'vue';
import Toast from '../components/ui/Toast.vue';

export interface ToastOptions {
  type?: 'success' | 'error' | 'warning' | 'info';
  duration?: number;
}

export const useToast = () => {
  const show = (message: string, options: ToastOptions = {}) => {
    const container = document.createElement('div');
    document.body.appendChild(container);

    const app = createApp({
      setup() {
        const handleClose = () => {
          setTimeout(() => {
            app.unmount();
            document.body.removeChild(container);
          }, 300);
        };

        return () => h(Toast, {
          message,
          type: options.type || 'info',
          duration: options.duration || 3000,
          onClose: handleClose
        });
      }
    });

    app.mount(container);
  };

  return {
    success: (message: string, duration?: number) => show(message, { type: 'success', duration }),
    error: (message: string, duration?: number) => show(message, { type: 'error', duration }),
    warning: (message: string, duration?: number) => show(message, { type: 'warning', duration }),
    info: (message: string, duration?: number) => show(message, { type: 'info', duration })
  };
};

