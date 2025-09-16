import { dom } from './dom.js';
import { showStatus } from './status.js';

export function getBrowserInfo() {
    const userAgent = navigator.userAgent;
    if (userAgent.includes('Chrome')) return 'Google Chrome';
    if (userAgent.includes('Firefox')) return 'Mozilla Firefox';
    if (userAgent.includes('Safari') && !userAgent.includes('Chrome')) return 'Apple Safari';
    if (userAgent.includes('Edge')) return 'Microsoft Edge';
    return 'Неизвестный браузер';
}

export function checkBrowserSupport() {
    dom.browserInfo.textContent = getBrowserInfo();

    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        dom.getUserMediaSupport.textContent = '✅ Поддерживается';
    } else {
        dom.getUserMediaSupport.textContent = '❌ НЕ поддерживается';
        showStatus('Ваш браузер не поддерживает getUserMedia API', 'error');
        dom.startBtn.disabled = true;
        return;
    }

    const isHttps = location.protocol === 'https:' || location.hostname === 'localhost';
    dom.httpsStatus.textContent = isHttps ? '✅ Безопасное соединение' : '❌ Требуется HTTPS';

    if (!isHttps) {
        showStatus('Для работы камеры требуется HTTPS соединение', 'error');
    }
}
