import path from 'node:path'
import { fileURLToPath } from 'node:url'

import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import postcssPxToRem from 'postcss-pxtorem'

export default defineConfig(() => {
  // 开发环境代理目标（服务器上后端 runserver 端口）；本地联调改用注释那行
  const proxyTarget = 'http://60.205.199.162:8007'
  // const proxyTarget = 'http://192.168.3.72:8000'
  return {
    // 子路径部署：线上入口 http://60.205.199.162/tdsms/，资源前缀变为 /tdsms/assets/
    base: '/tdsms/',
    plugins: [
      vue(),
      // 自动导入 vue / vue-router 的 API（ref、reactive、useRouter 等），无需手动 import
      AutoImport({
        imports: ['vue', 'vue-router'],
        resolvers: [ElementPlusResolver()],
        dts: 'src/auto-imports.d.ts',
      }),
      // 自动按需导入 Element Plus 组件，模板里直接用 <el-button> 等
      Components({
        resolvers: [ElementPlusResolver()],
        dts: 'src/components.d.ts',
      }),
    ],
    resolve: {
      alias: {
        '@': path.resolve(path.dirname(fileURLToPath(import.meta.url)), 'src'),
      },
    },
    server: {
      port: 8085,
      host: '0.0.0.0',
      open: true,
      proxy: {
        // 接口走 /tdsms/api 标记，避免与静态 SPA 在 nginx 里撞车。
        // 这里复刻线上 nginx：把 /tdsms/api 前缀换成 /tdsms 再转给后端（:8007），后端本身不认 /api。
        '/tdsms/api': {
          target: proxyTarget,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/tdsms\/api/, '/tdsms'),
        },
      },
    },
    css: {
      postcss: {
        plugins: [
          // px → rem 自动转换，配合 src/utils/rem.js 做屏幕自适应
          postcssPxToRem({
            rootValue: 16,
            propList: ['*'],
            mediaQuery: false,
            minPixelValue: 0, // 小于 2px 的边框等不转换，避免缩放后边框模糊或消失
          }),
        ],
      },
      preprocessorOptions: {
        less: {
          javascriptEnabled: true,
        },
      },
    },
  }
})
