const { app, BrowserWindow } = require('electron');
const path = require('path');
const { fork } = require('child_process');

let mainWindow;
let backendProcess;

// Electron 공식 패키징 여부 확인 방식
const isPackaged = app.isPackaged;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 900,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
    title: "yuextraw"
  });

  if (!isPackaged) {
    // 개발 모드: Vite 서버 접속
    mainWindow.loadURL('http://localhost:5173');
    mainWindow.webContents.openDevTools();
  } else {
    // 배포 모드: 빌드된 HTML 파일 로드
    // 패키징된 앱에서는 __dirname이 보통 앱의 루트를 가리킵니다.
    const indexPath = path.join(__dirname, 'frontend', 'dist', 'index.html');
    mainWindow.loadFile(indexPath).catch(err => {
      console.error('Failed to load file:', err);
    });
    
    // 문제를 확인하기 위해 배포 모드에서도 개발자 도구를 켜둡니다. (확인 후 제거 가능)
    // mainWindow.webContents.openDevTools();
  }

  mainWindow.on('closed', () => (mainWindow = null));
}

function startBackend() {
  const backendPath = path.join(__dirname, 'backend', 'index.js');
  
  backendProcess = fork(backendPath, [], {
    env: { 
      ...process.env, 
      PORT: 5000, 
      NODE_ENV: isPackaged ? 'production' : 'development',
      ELECTRON_RUN_AS_NODE: '1'
    }
  });

  backendProcess.on('error', (err) => {
    console.error('Backend process error:', err);
  });
}

app.on('ready', () => {
  startBackend();
  createWindow();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (mainWindow === null) {
    createWindow();
  }
});

app.on('before-quit', () => {
  if (backendProcess) {
    backendProcess.kill();
  }
});
