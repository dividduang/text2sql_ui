import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    name: 'PluginText2Sql',
    path: '/plugins/text2sql',
    redirect: '/plugins/text2sql/dataset',
    meta: {
      title: $t('text2sql.menu'),
      icon: 'mdi:database-search-outline',
    },
  },
  {
    name: 'PluginText2SqlDataset',
    path: '/plugins/text2sql/dataset',
    component: () => import('../views/text2sql/index.vue'),
    meta: {
      title: $t('text2sql.dataset'),
      icon: 'mdi:database-search-outline',
    },
  },
];

export default routes;
