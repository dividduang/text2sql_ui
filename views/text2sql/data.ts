import type {
  AIText2SqlDatasetResult,
  AIText2SqlExampleResult,
  AIText2SqlTableResult,
} from '../../api';

import type { VbenFormSchema } from '#/adapter/form';
import type { OnActionClickFn, VxeGridProps } from '#/adapter/vxe-table';

import { $t } from '@vben/locales';

// ---------------- 数据集 ----------------

export function useDatasetColumns(
  onActionClick?: OnActionClickFn<AIText2SqlDatasetResult>,
): VxeGridProps['columns'] {
  return [
    { field: 'seq', title: $t('common.table.id'), type: 'seq', width: 50 },
    { field: 'name', title: $t('text2sql.page.dataset.name'), minWidth: 160 },
    {
      field: 'description',
      title: $t('text2sql.page.dataset.description'),
      align: 'left',
    },
    {
      field: 'enabled',
      title: $t('text2sql.page.dataset.status'),
      width: 80,
      formatter({ cellValue }) {
        return cellValue ? $t('common.yes') : $t('common.no');
      },
    },
    {
      field: 'operation',
      title: $t('common.table.operation'),
      align: 'center',
      fixed: 'right',
      width: 140,
      cellRender: {
        attrs: {
          onClick: onActionClick,
        },
        name: 'CellOperation',
        options: ['edit', 'delete'],
      },
    },
  ];
}

export const datasetQuerySchema: VbenFormSchema[] = [
  {
    component: 'Input',
    fieldName: 'name',
    label: $t('text2sql.page.dataset.nameQuery'),
  },
  {
    component: 'Select',
    componentProps: {
      allowClear: true,
      options: [
        { label: $t('text2sql.page.dataset.enabled'), value: 1 },
        { label: $t('text2sql.page.dataset.disabledOption'), value: 0 },
      ],
    },
    fieldName: 'enabled',
    label: $t('text2sql.page.dataset.status'),
  },
];

export const datasetSchema: VbenFormSchema[] = [
  {
    component: 'Input',
    fieldName: 'name',
    label: $t('text2sql.page.dataset.name'),
    rules: 'required',
  },
  {
    component: 'Textarea',
    componentProps: { autoSize: { minRows: 2, maxRows: 4 } },
    fieldName: 'description',
    label: $t('text2sql.page.dataset.description'),
  },
  {
    component: 'RadioGroup',
    componentProps: {
      buttonStyle: 'solid',
      options: [
        { label: $t('text2sql.page.dataset.enabled'), value: 1 },
        { label: $t('text2sql.page.dataset.disabledOption'), value: 0 },
      ],
      optionType: 'button',
    },
    defaultValue: 1,
    fieldName: 'enabled',
    label: $t('text2sql.page.dataset.status'),
  },
  {
    component: 'InputNumber',
    componentProps: { class: 'w-full', min: 0 },
    defaultValue: 0,
    fieldName: 'sort',
    label: $t('text2sql.page.dataset.sort'),
  },
];

// ---------------- 已选数据表（数据源） ----------------

export function useSelectedTableColumns(
  onActionClick?: OnActionClickFn<AIText2SqlTableResult>,
): VxeGridProps['columns'] {
  return [
    { field: 'seq', title: $t('common.table.id'), type: 'seq', width: 50 },
    { field: 'table_name', title: $t('text2sql.page.table.name'), width: 180 },
    {
      field: 'schema_name',
      title: $t('text2sql.page.table.schema'),
      width: 100,
    },
    {
      field: 'table_comment',
      title: $t('text2sql.page.table.comment'),
      align: 'left',
    },
    {
      field: 'custom_desc',
      title: $t('text2sql.page.table.customDesc'),
      align: 'left',
    },
    {
      field: 'enabled',
      title: $t('text2sql.page.table.status'),
      width: 80,
      formatter({ cellValue }) {
        return cellValue ? $t('common.yes') : $t('common.no');
      },
    },
    {
      field: 'operation',
      title: $t('common.table.operation'),
      align: 'center',
      fixed: 'right',
      width: 140,
      cellRender: {
        attrs: {
          onClick: onActionClick,
        },
        name: 'CellOperation',
        options: ['edit', 'delete'],
      },
    },
  ];
}

export const selectedTableQuerySchema: VbenFormSchema[] = [
  {
    component: 'Input',
    fieldName: 'table_name',
    label: $t('text2sql.page.table.name'),
  },
  {
    component: 'Select',
    componentProps: {
      allowClear: true,
      options: [
        { label: $t('text2sql.page.table.enabled'), value: 1 },
        { label: $t('text2sql.page.table.disabledOption'), value: 0 },
      ],
    },
    fieldName: 'enabled',
    label: $t('text2sql.page.table.status'),
  },
];

export const selectedTableSchema: VbenFormSchema[] = [
  {
    component: 'Input',
    componentProps: { disabled: true },
    fieldName: 'table_name',
    label: $t('text2sql.page.table.name'),
  },
  {
    component: 'Textarea',
    componentProps: {
      autoSize: { minRows: 3, maxRows: 6 },
      placeholder: $t('text2sql.page.table.customDescPlaceholder'),
    },
    fieldName: 'custom_desc',
    help: $t('text2sql.page.table.customDescHelp'),
    label: $t('text2sql.page.table.customDesc'),
  },
  {
    component: 'RadioGroup',
    componentProps: {
      buttonStyle: 'solid',
      options: [
        { label: $t('text2sql.page.table.enabled'), value: 1 },
        { label: $t('text2sql.page.table.disabledOption'), value: 0 },
      ],
      optionType: 'button',
    },
    defaultValue: 1,
    fieldName: 'enabled',
    label: $t('text2sql.page.table.status'),
  },
  {
    component: 'InputNumber',
    componentProps: { class: 'w-full', min: 0 },
    defaultValue: 0,
    fieldName: 'sort',
    label: $t('text2sql.page.table.sort'),
  },
];

// ---------------- Few-shot 样例 ----------------

export function useExampleColumns(
  onActionClick?: OnActionClickFn<AIText2SqlExampleResult>,
): VxeGridProps['columns'] {
  return [
    { field: 'seq', title: $t('common.table.id'), type: 'seq', width: 50 },
    {
      field: 'question',
      title: $t('text2sql.page.example.question'),
      align: 'left',
      minWidth: 200,
    },
    {
      field: 'sql',
      title: $t('text2sql.page.example.sql'),
      align: 'left',
      minWidth: 240,
    },
    {
      field: 'related_tables',
      title: $t('text2sql.page.example.relatedTables'),
      width: 160,
    },
    { field: 'note', title: $t('text2sql.page.example.note'), align: 'left' },
    {
      field: 'enabled',
      title: $t('text2sql.page.example.status'),
      width: 80,
      formatter({ cellValue }) {
        return cellValue ? $t('common.yes') : $t('common.no');
      },
    },
    {
      field: 'operation',
      title: $t('common.table.operation'),
      align: 'center',
      fixed: 'right',
      width: 140,
      cellRender: {
        attrs: {
          onClick: onActionClick,
        },
        name: 'CellOperation',
        options: ['edit', 'delete'],
      },
    },
  ];
}

export const exampleQuerySchema: VbenFormSchema[] = [
  {
    component: 'Input',
    fieldName: 'question',
    label: $t('text2sql.page.example.question'),
  },
  {
    component: 'Select',
    componentProps: {
      allowClear: true,
      options: [
        { label: $t('text2sql.page.example.enabled'), value: 1 },
        { label: $t('text2sql.page.example.disabledOption'), value: 0 },
      ],
    },
    fieldName: 'enabled',
    label: $t('text2sql.page.example.status'),
  },
];

export const exampleSchema: VbenFormSchema[] = [
  {
    component: 'Textarea',
    componentProps: { autoSize: { minRows: 2, maxRows: 4 } },
    fieldName: 'question',
    label: $t('text2sql.page.example.naturalLanguageQuestion'),
    rules: 'required',
  },
  {
    component: 'Textarea',
    componentProps: { autoSize: { minRows: 3, maxRows: 8 } },
    fieldName: 'sql',
    label: $t('text2sql.page.example.sql'),
    rules: 'required',
  },
  {
    component: 'Input',
    componentProps: {
      placeholder: $t('text2sql.page.example.relatedTablesPlaceholder'),
    },
    fieldName: 'related_tables',
    help: $t('text2sql.page.example.relatedTablesHelp'),
    label: $t('text2sql.page.example.relatedTables'),
  },
  {
    component: 'Textarea',
    fieldName: 'note',
    label: $t('text2sql.page.example.note'),
  },
  {
    component: 'RadioGroup',
    componentProps: {
      buttonStyle: 'solid',
      options: [
        { label: $t('text2sql.page.example.enabled'), value: 1 },
        { label: $t('text2sql.page.example.disabledOption'), value: 0 },
      ],
      optionType: 'button',
    },
    defaultValue: 1,
    fieldName: 'enabled',
    label: $t('text2sql.page.example.status'),
  },
  {
    component: 'InputNumber',
    componentProps: { class: 'w-full', min: 0 },
    defaultValue: 0,
    fieldName: 'sort',
    label: $t('text2sql.page.example.sort'),
  },
];
