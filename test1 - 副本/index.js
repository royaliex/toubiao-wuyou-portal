import { createApp } from 'vue';
import App from './App.vue';

const app = createApp(App);

app.config.errorHandler = (err) => {
    console.error(err);
    // 显示错误信息
    const el = document.createElement('div');
    Object.assign(el.style, {
        position: 'fixed', top: '0', left: '0', width: '100%', padding: '20px',
        background: 'rgba(220, 38, 38, 0.9)', color: 'white', zIndex: '9999',
        fontFamily: 'monospace', whiteSpace: 'pre-wrap'
    });
    el.textContent = 'Application Error:\n' + err.toString();
    document.body.appendChild(el);
};

app.mount('#app');
