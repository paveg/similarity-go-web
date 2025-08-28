import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://paveg.github.io',
  base: process.env.NODE_ENV === 'production' ? '/similarity-go-web' : '/',
  integrations: [
    starlight({
      title: 'similarity-go',
      description: 'A Go code similarity detection CLI tool using AST analysis',
      social: [
        {
          label: 'GitHub',
          icon: 'github',
          href: 'https://github.com/paveg/similarity-go',
        },
      ],
      defaultLocale: 'root',
      locales: {
        root: {
          label: 'English',
          lang: 'en',
        },
        ja: {
          label: '日本語',
          lang: 'ja',
        },
      },
      sidebar: [
        {
          label: 'Getting Started',
          translations: {
            ja: 'はじめに',
          },
          items: [
            { 
              label: 'Installation', 
              link: '/getting-started/installation/',
              translations: {
                ja: 'インストール',
              },
            },
            { 
              label: 'Quick Start', 
              link: '/getting-started/quick-start/',
              translations: {
                ja: 'クイックスタート',
              },
            },
          ],
        },
        {
          label: 'API Reference',
          translations: {
            ja: 'API リファレンス',
          },
          items: [
            { 
              label: 'CLI Commands', 
              link: '/api/commands/',
              translations: {
                ja: 'CLI コマンド',
              },
            },
            { 
              label: 'Configuration', 
              link: '/api/configuration/',
              translations: {
                ja: '設定',
              },
            },
          ],
        },
        {
          label: 'Algorithms',
          translations: {
            ja: 'アルゴリズム',
          },
          items: [
            { 
              label: 'AST Analysis', 
              link: '/algorithms/ast-analysis/',
              translations: {
                ja: 'AST 解析',
              },
            },
            { 
              label: 'Similarity Detection', 
              link: '/algorithms/similarity-detection/',
              translations: {
                ja: '類似性検出',
              },
            },
          ],
        },
      ],
      customCss: [
        './src/styles/global.css',
      ],
    }),
  ],
});