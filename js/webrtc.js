// webrtc.js - добавить к существующим файлам
import { dom } from './dom.js';
import { state } from './state.js';
import { showStatus } from './status.js';

export class WebRTCConnection {
  constructor() {
    this.socket = null;
    this.peerConnection = null;
    this.localStream = null;
    this.roomId = null;
    this.signalingUrl = 'http://localhost:3000';
  }

  async init() {
    try {
      // Подключение к signaling серверу
      this.socket = io(this.signalingUrl);

      // Настройка WebRTC соединения
      this.peerConnection = new RTCPeerConnection({
        iceServers: [
          { urls: 'stun:stun.l.google.com:19302' }
        ]
      });

      this.setupSocketHandlers();
      this.setupPeerConnectionHandlers();

      showStatus('✅ WebRTC инициализирован', 'success');
    } catch (error) {
      console.error('Ошибка инициализации WebRTC:', error);
      showStatus('❌ Ошибка WebRTC: ' + error.message, 'error');
    }
  }

  setupSocketHandlers() {
    this.socket.on('connect', () => {
      showStatus('📡 Подключен к signaling серверу', 'success');
    });

    this.socket.on('user-joined', (data) => {
      showStatus(`👤 Пользователь ${data.userId} присоединился`, 'info');
      this.createOffer();
    });

    this.socket.on('offer', async (data) => {
      await this.handleOffer(data.offer);
    });

    this.socket.on('answer', async (data) => {
      await this.handleAnswer(data.answer);
    });

    this.socket.on('ice-candidate', async (data) => {
      await this.handleIceCandidate(data.candidate);
    });

    this.socket.on('user-left', (data) => {
      showStatus(`👤 Пользователь ${data.userId} отключился`, 'info');
    });
  }

  setupPeerConnectionHandlers() {
    this.peerConnection.onicecandidate = (event) => {
      if (event.candidate) {
        this.socket.emit('ice-candidate', {
          roomId: this.roomId,
          candidate: event.candidate
        });
      }
    };

    this.peerConnection.ontrack = (event) => {
      // Получен удаленный поток
      dom.remoteVideo.srcObject = event.streams[0];
      showStatus('📺 Получен удаленный видео поток', 'success');
    };
  }

  joinRoom(roomId) {
    this.roomId = roomId;
    this.socket.emit('join-room', roomId);
    showStatus(`🚪 Подключение к комнате: ${roomId}`, 'info');
  }

  addLocalStream(stream) {
    this.localStream = stream;
    // Добавляем треки к peer connection
    stream.getTracks().forEach(track => {
      this.peerConnection.addTrack(track, stream);
    });
  }

  async createOffer() {
    try {
      const offer = await this.peerConnection.createOffer();
      await this.peerConnection.setLocalDescription(offer);

      this.socket.emit('offer', {
        roomId: this.roomId,
        offer: offer
      });

      showStatus('📤 Отправлен offer', 'info');
    } catch (error) {
      console.error('Ошибка создания offer:', error);
    }
  }

  async handleOffer(offer) {
    try {
      await this.peerConnection.setRemoteDescription(offer);

      const answer = await this.peerConnection.createAnswer();
      await this.peerConnection.setLocalDescription(answer);

      this.socket.emit('answer', {
        roomId: this.roomId,
        answer: answer
      });

      showStatus('📥 Получен offer, отправлен answer', 'info');
    } catch (error) {
      console.error('Ошибка обработки offer:', error);
    }
  }

  async handleAnswer(answer) {
    try {
      await this.peerConnection.setRemoteDescription(answer);
      showStatus('📥 Получен answer', 'success');
    } catch (error) {
      console.error('Ошибка обработки answer:', error);
    }
  }

  async handleIceCandidate(candidate) {
    try {
      await this.peerConnection.addIceCandidate(candidate);
    } catch (error) {
      console.error('Ошибка добавления ICE candidate:', error);
    }
  }
}
