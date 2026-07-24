import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

/** 菜单挂在 AI 下（backend access 以 sys_menu 为准）；静态路由仅作兜底 */
const routes: RouteRecordRaw[] = [
  {
    name: 'Text2SqlDataset',
    path: '/plugins/ai/text2sql',
    component: () => import('../views/text2sql/index.vue'),
    meta: {
      title: $t('text2sql.dataset'),
      icon: 'mdi:database-search-outline',
    },
  },
];

export default routes;
