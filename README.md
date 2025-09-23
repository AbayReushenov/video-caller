# WebRTC Camera Test

Простой проект для проверки доступа к камере и микрофону в браузере через `getUserMedia`.

## Возможности
- Запуск и остановка камеры
- Отображение статусов и информации о браузере
- Проверка HTTPS и поддержки `getUserMedia`
- Сканирование доступных аудио/видео-устройств

## Структура проекта
```
video-caller/
├─ index.html              # Основная страница
├─ css/
│  └─ styles.css           # Стили
├─ js/
│  ├─ main.js              # Точка входа, инициализация
│  ├─ dom.js               # Ссылки на DOM-элементы
│  ├─ status.js            # Отображение статусов
│  ├─ browser.js           # Проверки браузера и HTTPS
│  ├─ devices.js           # Сканирование устройств
│  └─ camera.js            # Логика камеры (start/stop, ошибки)
├─ test-camera.html        # Старый файл (оставлен для совместимости)
└─ README.md
```

## Запуск
1. Откройте `index.html` в браузере.
2. Для работы камеры требуется `https` или запуск с `localhost`.

### Локальный сервер (рекомендуется)
Для корректной работы модулей (`type="module"`) и медиа-API удобнее запускать простой сервер.

- Python 3:
```bash
python3 -m http.server 8080 --bind 127.0.0.1
```
Откройте `http://127.0.0.1:8080/index.html`.

- Node.js (serve):
```bash
npx serve . -l 8080
```

## GitHub
Проект инициализирован для сохранения на GitHub. Создайте репозиторий и выполните команды из раздела ниже.

## Публикация в GitHub
```bash
git init -b main
echo "node_modules/\n.DS_Store\n.vscode/" > .gitignore
git add .
git commit -m "chore: initial modular refactor"
# Затем создайте репозиторий на GitHub и свяжите:
# git remote add origin git@github.com:<user>/video-caller.git
# git push -u origin main
```

## План тестирования

# Этап 1: Запуск сервера
```bash
cd video-caller-server
npm run dev

```
# Этап 2: Подготовка двух копий клиента
```bash
# Создать копию для второго пользователя
cp -r video-caller video-caller-user2
```

# Этап 3: Запуск клиентов
```bash
# Терминал 2
cd video-caller
python3 -m http.server 8080

# Терминал 3
cd video-caller-user2
python3 -m http.server 8081
```

# Этап 4: Тестирование
Браузер 1: http://localhost:8080 → Запустить камеру → Ввести комнату "test123"

Браузер 2: http://localhost:8081 → Запустить камеру → Ввести комнату "test123"

Результат: Должны увидеть видео друг друга в элементе remoteVideo

Такая схема позволит полноценно протестировать WebRTC соединение локально перед деплоем на Render !

## Лицензия
MIT
