# JavaScript 数组核心方法：`filter` 专项练习

> 共 10 题，由浅入深覆盖条件筛选、数据清洗、多条件组合、索引利用与性能优化等典型场景。

## 知识速览

```js
const newArr = arr.filter((item, index, array) => boolean);
```

- 回调返回 `true` 的元素会被保留，返回 `false` 的元素被过滤掉。
- **不修改原数组**，而是返回一个新数组。
- 回调依次接收三个参数：当前元素 `item`、下标 `index`、原数组 `array`。
- 常用于：条件筛选、删除指定项、数据清洗、多字段搜索、数组去重。

## 题目目录

| 题号 | 题目 | 核心考点 |
| :---: | --- | --- |
| 1 | 筛选偶数的正数 | 多条件组合判断 |
| 2 | 过滤短字符串 | 字符串长度判断 |
| 3 | 表单无效数据清洗 | 空值过滤 + `trim()` |
| 4 | 删除列表中的指定项 | 前端 CRUD（不可变删除） |
| 5 | 电商多条件商品筛选 | 对象多字段条件 |
| 6 | 搜索框多字段模糊匹配 | 大小写不敏感 + `includes()` |
| 7 | 过滤嵌套数组属性 | `includes()` / `some()` |
| 8 | 保留偶数索引位置的元素 | 回调 `index` 参数 |
| 9 | 利用 `filter + indexOf` 实现数组去重 | `indexOf` 首次出现特性 |
| 10 | 双数组求差集 | 黑名单过滤 + `Set` 性能优化 |

---

## 第 1 题：筛选偶数的正数

给定整数数组，请使用 `filter` 筛选出所有大于 0 的偶数。

```js
const nums = [-4, -1, 0, 2, 5, 8, 11, 14];
```

**预期结果：** `[2, 8, 14]`

---

## 第 2 题：过滤短字符串

给定单词数组，请筛选出字符长度大于 4 的单词。

```js
const words = ['cat', 'elephant', 'dog', 'tiger', 'ant', 'giraffe'];
```

---

## 第 3 题：表单无效数据清洗

用户提交的标签数组中混入了一些无效空值：

```js
const rawTags = ['前端', '', 'JavaScript', null, '   ', undefined, 'Vue', false];
```

请使用 `filter` 过滤掉所有空值以及去除首尾空格后为空字符串的项。

> **提示：** 可结合 `.trim()` 判断。

**预期结果：** `['前端', 'JavaScript', 'Vue']`

---

## 第 4 题：删除列表中的指定项（前端 CRUD 经典操作）

给定文章列表：

```js
const articles = [
  { id: 'a1', title: 'ES6 入门' },
  { id: 'a2', title: '深入理解闭包' },
  { id: 'a3', title: '异步编程指南' }
];
```

用户点击了删除 `id` 为 `'a2'` 的文章。请使用 `filter` 返回删除后的新文章数组（不修改原数组）。

---

## 第 5 题：电商多条件商品筛选

给定商品列表：

```js
const items = [
  { name: '无线耳机', category: '数码', price: 299, rating: 4.8 },
  { name: '机械键盘', category: '数码', price: 599, rating: 4.5 },
  { name: '人体工学椅', category: '家具', price: 1299, rating: 4.9 },
  { name: '桌面台灯', category: '数码', price: 159, rating: 4.2 },
  { name: '显示器支架', category: '数码', price: 249, rating: 4.7 }
];
```

请筛选出分类为 `'数码'`、价格在 500 元以下（含 500）、且评分大于等于 4.6 的商品。

---

## 第 6 题：搜索框多字段模糊匹配

给定联系人列表：

```js
const contacts = [
  { name: 'Zhang San', email: 'zhangsan@example.com' },
  { name: 'Li Si', email: 'lisi@work.org' },
  { name: 'Wang Wu', email: 'wang_san@gmail.com' }
];
const keyword = 'SAN';
```

请实现搜索过滤：只要联系人的 `name` 或 `email` 中包含关键词 `keyword`（不区分大小写），就保留该联系人。

---

## 第 7 题：过滤嵌套数组属性（结合 `some` 或 `includes`）

给定博客文章列表，每篇文章都有一个 `tags` 数组：

```js
const posts = [
  { title: 'React 19 新特性', tags: ['React', '前端', 'Hooks'] },
  { title: 'Python 数据分析', tags: ['Python', 'AI'] },
  { title: 'Node.js 性能优化', tags: ['Node', '后端', '性能'] },
  { title: 'Vue 3 组合式 API', tags: ['Vue', '前端'] }
];
```

请筛选出所有包含 `'前端'` 标签的文章。

---

## 第 8 题：保留偶数索引位置的元素（利用 `index` 参数）

给定字母数组，请使用 `filter` 仅保留下标（`index`）为偶数的元素。

```js
const letters = ['a', 'b', 'c', 'd', 'e', 'f', 'g'];
```

**预期结果：** `['a', 'c', 'e', 'g']`

---

## 第 9 题：经典面试题 —— 利用 `filter + indexOf` 实现数组去重

不使用 `Set`，请仅使用 `filter` 配合 `indexOf` 方法，对下面的数组进行去重。

```js
const arr = [1, 2, 2, 3, 4, 4, 4, 5, 1];
```

**预期结果：** `[1, 2, 3, 4, 5]`

> **提示：** 思考 `indexOf` 总是返回元素第一次出现的位置这一特性。

---

## 第 10 题：双数组求差集（权限 / 黑名单过滤）

后端返回了所有用户 ID 列表，以及一份黑名单用户 ID 列表：

```js
const allUsers = [
  { id: 101, name: 'Alice' },
  { id: 102, name: 'Bob' },
  { id: 103, name: 'Charlie' },
  { id: 104, name: 'David' }
];
const blacklistIds = [102, 104];
```

请使用 `filter` 过滤掉所有在黑名单中的用户，返回正常用户对象数组。

> **思考：** 如果 `allUsers` 和 `blacklistIds` 都有上万条数据，如何配合 `Set` 让过滤性能达到最优？
