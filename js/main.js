import { dom } from './dom.js'
import { checkBrowserSupport } from './browser.js'
import { checkDevices } from './devices.js'
import { startCamera, stopCamera } from './camera.js'
import { WebRTCConnection } from './webrtc.js'

// Глобальная переменная для WebRTC
let webrtcConnection = null

function setupEventListeners() {
    dom.startBtn.addEventListener('click', async () => {
        await startCamera()

        // После успешного запуска камеры, инициализируем WebRTC
        if (state.localStream && !webrtcConnection) {
            webrtcConnection = new WebRTCConnection()
            await webrtcConnection.init()
            webrtcConnection.addLocalStream(state.localStream)

            // Присоединяемся к тестовой комнате
            const roomId = prompt('Введите ID комнаты:', 'test-room')
            if (roomId) {
                webrtcConnection.joinRoom(roomId)
            }
        }
    })

    dom.stopBtn.addEventListener('click', stopCamera)

    dom.localVideo.addEventListener('error', function (e) {
        console.error('Ошибка видео элемента:', e)
    })

    dom.localVideo.addEventListener('loadedmetadata', function () {
        console.log('Видео загружено:', {
            width: dom.localVideo.videoWidth,
            height: dom.localVideo.videoHeight,
            duration: dom.localVideo.duration,
        })
    })
}

window.addEventListener('DOMContentLoaded', () => {
    checkBrowserSupport()
    checkDevices()
    setupEventListeners()
})
