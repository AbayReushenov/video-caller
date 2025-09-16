import { dom } from './dom.js';
import { state } from './state.js';
import { showStatus } from './status.js';
import { checkDevices } from './devices.js';

export async function startCamera() {
    try {
        showStatus('Запрашиваем доступ к камере и микрофону...', 'info');
        dom.startBtn.disabled = true;

        const constraints = {
            video: {
                width: { ideal: 640 },
                height: { ideal: 480 },
                facingMode: 'user'
            },
            audio: {
                echoCancellation: true,
                noiseSuppression: true,
                autoGainControl: true
            }
        };

        state.localStream = await navigator.mediaDevices.getUserMedia(constraints);
        dom.localVideo.srcObject = state.localStream;

        showStatus('✅ Камера успешно запущена!', 'success');

        dom.startBtn.disabled = true;
        dom.stopBtn.disabled = false;

        logStreamInfo(state.localStream);
        checkDevices();
    } catch (error) {
        console.error('Ошибка при запуске камеры:', error);
        handleCameraError(error);
        dom.startBtn.disabled = false;
    }
}

export function stopCamera() {
    if (state.localStream) {
        state.localStream.getTracks().forEach(track => {
            track.stop();
            console.log(`Остановлен трек: ${track.kind}`);
        });

        dom.localVideo.srcObject = null;
        state.localStream = null;

        showStatus('Камера остановлена', 'info');

        dom.startBtn.disabled = false;
        dom.stopBtn.disabled = true;
    }
}

export function handleCameraError(error) {
    let message = 'Неизвестная ошибка доступа к камере';

    switch (error.name) {
        case 'NotAllowedError':
            message = '❌ Доступ к камере запрещён пользователем. Разрешите доступ в настройках браузера.';
            break;
        case 'NotFoundError':
            message = '❌ Камера или микрофон не найдены на устройстве.';
            break;
        case 'NotSupportedError':
            message = '❌ Браузер не поддерживает доступ к медиаустройствам.';
            break;
        case 'NotReadableError':
            message = '❌ Камера уже используется другим приложением.';
            break;
        case 'OverconstrainedError':
            message = '❌ Запрошенные параметры камеры не поддерживаются.';
            break;
        case 'SecurityError':
            message = '❌ Небезопасный контекст. Требуется HTTPS соединение.';
            break;
        default:
            message = `❌ Ошибка: ${error.message}`;
    }

    showStatus(message, 'error');
}

export function logStreamInfo(stream) {
    console.log('=== Информация о медиапотоке ===');
    console.log('Stream ID:', stream.id);

    stream.getTracks().forEach(track => {
        console.log(`${track.kind.toUpperCase()} трек:`, {
            label: track.label,
            enabled: track.enabled,
            muted: track.muted,
            readyState: track.readyState,
            settings: track.getSettings()
        });
    });
}
