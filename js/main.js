import { dom } from './dom.js';
import { checkBrowserSupport } from './browser.js';
import { checkDevices } from './devices.js';
import { startCamera, stopCamera } from './camera.js';

function setupEventListeners() {
    dom.startBtn.addEventListener('click', startCamera);
    dom.stopBtn.addEventListener('click', stopCamera);

    dom.localVideo.addEventListener('error', function(e) {
        console.error('Ошибка видео элемента:', e);
    });

    dom.localVideo.addEventListener('loadedmetadata', function() {
        console.log('Видео загружено:', {
            width: dom.localVideo.videoWidth,
            height: dom.localVideo.videoHeight,
            duration: dom.localVideo.duration
        });
    });
}

window.addEventListener('DOMContentLoaded', () => {
    checkBrowserSupport();
    checkDevices();
    setupEventListeners();
});
