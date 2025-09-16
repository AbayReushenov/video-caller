import { dom } from './dom.js';

export async function checkDevices() {
    try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        const videoDevices = devices.filter(device => device.kind === 'videoinput');
        const audioDevices = devices.filter(device => device.kind === 'audioinput');
        
        let deviceHTML = '<ul>';
        deviceHTML += `<li>📹 Видеоустройств: ${videoDevices.length}</li>`;
        deviceHTML += `<li>🎤 Аудиоустройств: ${audioDevices.length}</li>`;
        
        videoDevices.forEach((device, index) => {
            deviceHTML += `<li>Камера ${index + 1}: ${device.label || 'Неизвестное устройство'}</li>`;
        });
        
        audioDevices.forEach((device, index) => {
            deviceHTML += `<li>Микрофон ${index + 1}: ${device.label || 'Неизвестное устройство'}</li>`;
        });
        
        deviceHTML += '</ul>';
        dom.deviceList.innerHTML = deviceHTML;
    } catch (error) {
        dom.deviceList.innerHTML = 'Не удалось получить список устройств';
        console.error('Ошибка при сканировании устройств:', error);
    }
}
