import { dom } from './dom.js';

export function showStatus(message, type = 'info') {
    dom.statusDiv.textContent = message;
    dom.statusDiv.className = `status ${type}`;
}
