'use strict';

// 隐藏文章目录和“最近文章/分类”侧栏的滚动条，保留滚轮和触控板滚动。
// 用 injector 注入样式，不修改主题文件；不需要时删掉本文件即可。
hexo.extend.injector.register('head_end',
  `<style>.toc-sidebar,.sidebar-sticky.is-sticky,.mobile-toc nav{-ms-overflow-style:none;scrollbar-width:none}.toc-sidebar::-webkit-scrollbar,.sidebar-sticky.is-sticky::-webkit-scrollbar,.mobile-toc nav::-webkit-scrollbar{display:none;width:0;height:0}</style>`);
