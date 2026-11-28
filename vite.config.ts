import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // 해시 라우팅이라 서버 설정 없이 어느 정적 호스팅에든 올릴 수 있다.
  base: './',
});
