import { ref } from 'vue';
import { createApp, h } from 'vue';
import ConfirmModal from '../components/ui/ConfirmModal.vue';

export interface ConfirmOptions {
  title?: string;
  type?: 'danger' | 'warning' | 'info';
  confirmText?: string;
  cancelText?: string;
}

export const useConfirm = () => {
  const confirm = (message: string, options: ConfirmOptions = {}): Promise<boolean> => {
    return new Promise((resolve) => {
      const container = document.createElement('div');
      document.body.appendChild(container);

      let visible = ref(true);

      const handleConfirm = () => {
        visible.value = false;
        setTimeout(() => {
          app.unmount();
          document.body.removeChild(container);
        }, 300);
        resolve(true);
      };

      const handleCancel = () => {
        visible.value = false;
        setTimeout(() => {
          app.unmount();
          document.body.removeChild(container);
        }, 300);
        resolve(false);
      };

      const app = createApp({
        setup() {
          return () => h(ConfirmModal, {
            visible: visible.value,
            title: options.title || '确认操作',
            message,
            type: options.type || 'info',
            confirmText: options.confirmText || '确认',
            cancelText: options.cancelText || '取消',
            onConfirm: handleConfirm,
            onCancel: handleCancel,
            'onUpdate:visible': (val: boolean) => {
              visible.value = val;
              if (!val) handleCancel();
            }
          });
        }
      });

      app.mount(container);
    });
  };

  return { confirm };
};

