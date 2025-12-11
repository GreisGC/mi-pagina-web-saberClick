import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import basicSsl from '@vitejs/plugin-basic-ssl';

export default defineConfig({
  plugins: [
    react(),
    basicSsl(),

    VitePWA({
      registerType: 'autoUpdate',

      includeAssets: [
        'icon/icon-192x192.png',
        'icon/icon-512x512.png',
        'images/apuntando-192x192.png',
        'images/apuntando-512x512.png',
        'images/mujer-192x192.png',
        'images/mujer-512x512.png',
        'images/cerebro_computadora-192x192.png',
        'images/cerebro_computadora-512x512.png',
        'images/pensador-192x192.png',
        'images/pensador-512x512.png',
        'images/pensador_2-512x512.png',
        'images/pensador_2-192x192.png',
        'images/pensador_3-512x512.png',
        'images/pensador_3-192x192.png',
        'images/pensador_lentes-512x512.png',
        'images/pensador_lentes-192x192.png',
        'images/screenshot-desktop.png',
        'images/screenshot-mobile.png'
      ],

      manifest: {
        name: "SaberClick",
        short_name: "SaberClick",
        description: "Tu aplicación educativa",
        theme_color: "#ffffff",
        background_color: "#ffffff",
        display: "standalone",
        orientation: "portrait",

        screenshots: [
          {
            src: "images/screenshot-desktop.png",
            sizes: "1920x1080",
            type: "image/png",
            form_factor: "wide"
          },
          {
            src: "images/screenshot-mobile.png",
            sizes: "540x720",
            type: "image/png",
            form_factor: "narrow"
          }
        ],

        icons: [
          {
            src: "icon/icon-192x192.png",
            sizes: "192x192",
            type: "image/png"
          },
          {
            src: "icon/icon-512x512.png",
            sizes: "512x512",
            type: "image/png"
          }
        ]
      }
    })
  ]
});
