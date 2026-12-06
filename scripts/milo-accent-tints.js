'use strict';

// Milo 只把 uiux.link_color 写进 --accent / --button，
// 由它派生的浅色块（按钮底、标签底色、选中高亮）仍是主题默认的蓝色。
// 这里按同一个主色生成一组派生色，让自定义配色在浅色模式下保持一致。
// 不改任何主题文件，升级主题不受影响；不需要时删掉本文件即可。
// 深色模式继续使用 Milo 自带的深色调色板，不做覆盖。

function toRgb(value) {
  const hex = String(value || '').trim().replace(/^#/, '');
  if (!/^([0-9a-f]{3}|[0-9a-f]{6})$/i.test(hex)) return null;
  const full = hex.length === 3 ? hex.split('').map(c => c + c).join('') : hex;
  return [0, 2, 4].map(i => parseInt(full.slice(i, i + 2), 16));
}

// 主题配置在生成阶段才读好，所以到这里再注册注入内容
hexo.extend.filter.register('before_generate', () => {
  const rgb = toRgb(hexo.theme.config.uiux?.link_color);
  if (!rgb) return;
  const [r, g, b] = rgb;
  hexo.extend.injector.register('head_end',
    `<style>:root{--accent-soft:rgba(${r},${g},${b},.05);--accent-border:rgba(${r},${g},${b},.28);--selection:rgba(${r},${g},${b},.15)}</style>`);
});
