# JavaScript 数组核心方法：`find` + `findIndex` 专项练习

> 共 10 题，分为「基础定位」「业务增删改查」「进阶与复合场景」三个模块，训练按条件查找元素、定位索引以及基于索引完成增删改的实战能力。

## 知识速览

| 方法 | 作用 | 返回值 | 找不到时 |
| --- | --- | --- | --- |
| `find` | 返回**第一个**满足条件的元素 | 元素本身 | `undefined` |
| `findIndex` | 返回**第一个**满足条件的元素下标 | 数字 | `-1` |
| `findLast` | 从后往前找，返回最后一个满足条件的元素 | 元素本身 | `undefined` |

```js
const item = arr.find((item, index, array) => boolean);
const idx  = arr.findIndex((item, index, array) => boolean);
```

- 找到目标即**短路停止**，不修改原数组。
- `find` 找不到返回 `undefined`，需用 `??` 或条件判断做默认值兜底。
- `findIndex` 找不到返回 `-1`，配合 `splice` 删除 / 插入前必须先判断 `idx !== -1`，否则会误删末尾元素。
- 典型场景：按 `id` 查详情、按条件定位后做增删改、配合 `includes` / `some` 查找嵌套结构。

## 题目目录

| 题号 | 模块 | 题目 | 核心考点 |
| :---: | --- | --- | --- |
| 1 | 基础定位 | 精准查找用户详情 | `find` 按 `id` 查对象 |
| 2 | 基础定位 | 寻找第一个符合多条件的用户 | `find` 多条件 + 空值兜底 |
| 3 | 基础定位 | 查找目标索引 | `findIndex` 基本定位 |
| 4 | 基础定位 | 找不到时的默认值兜底 | `find` 返回 `undefined` 的兜底 |
| 5 | 业务增删改查 | 安全删除指定元素 | `findIndex` + `splice`（先判 `-1`） |
| 6 | 业务增删改查 | 替换 / 更新列表中的某一项 | 定位后替换对象 |
| 7 | 业务增删改查 | 在指定元素「后面」插入新数据 | `findIndex` + 指定位置插入 |
| 8 | 进阶与复合场景 | 寻找最后一个满足条件的记录 | `findLast` / 逆向思路 |
| 9 | 进阶与复合场景 | 嵌套数组查找（`find + some / includes`） | 嵌套数组条件匹配 |
| 10 | 进阶与复合场景 | 结合 `filter` 或索引实现数组去重 | `filter` + `findIndex` |

---

## 公共数据

**第 1～6 题共用以下用户权限数据：**

```js
const users = [
  { id: 101, name: 'Alice', role: 'admin', active: true },
  { id: 102, name: 'Bob', role: 'editor', active: false },
  { id: 103, name: 'Charlie', role: 'editor', active: true },
  { id: 104, name: 'David', role: 'viewer', active: true }
];
```

---

## 一、基础定位（`find` 与 `findIndex`）

### 第 1 题：精准查找用户详情

**需求：** 找到 `id` 为 103 的用户对象。

**预期结果：** `{ id: 103, name: 'Charlie', role: 'editor', active: true }`

---

### 第 2 题：寻找第一个符合多条件的用户

**需求：** 找出第一个角色为 `'editor'` 且处于激活状态（`active: true`）的用户名（`name`）。（注意处理找不到的情况，防止报错）

**预期结果：** `'Charlie'`

---

### 第 3 题：查找目标索引

**需求：** 找到用户 `'Bob'` 在 `users` 数组中的索引位置。

**预期结果：** `1`

---

### 第 4 题：找不到时的默认值兜底

**需求：** 查找 `role` 为 `'superadmin'` 的用户，如果找不到，则返回默认对象 `{ name: '访客', role: 'guest' }`。

**预期结果：** `{ name: '访客', role: 'guest' }`

---

## 二、业务增删改查（`findIndex` 核心实战）

### 第 5 题：安全删除指定元素

**给定数据：**

```js
let tags = ['HTML', 'CSS', 'jQuery', 'JavaScript', 'React'];
```

**需求：** 使用 `findIndex` 找到 `'jQuery'` 的位置，如果存在，则将其从原数组中删除。

**预期结果：** `tags` 变为 `['HTML', 'CSS', 'JavaScript', 'React']`

---

### 第 6 题：替换 / 更新列表中的某一项

**给定数据：**

```js
const todos = [
  { id: 1, text: '买牛奶', done: false },
  { id: 2, text: '写周报', done: false },
  { id: 3, text: '看电影', done: false }
];
```

**需求：** 找到 `id` 为 2 的待办事项索引，将其状态更新为 `{ id: 2, text: '写周报（已完成）', done: true }`。

**预期结果：** `todos[1]` 变为更新后的对象。

---

### 第 7 题：在指定元素「后面」插入新数据

**给定数据：** 接第 6 题的 `todos`。

**需求：** 找到 `id` 为 1 的任务，在它紧接着的后面插入一条新任务 `{ id: 4, text: '取快递', done: false }`。

**预期结果：** `todos` 长度为 4，新任务位于索引 1 的位置。

---

## 三、进阶与复合场景

### 第 8 题：寻找最后一个满足条件的记录（`findLast` 或逆向思路）

**给定数据：**

```js
const logs = [
  { time: '10:00', status: 'success' },
  { time: '10:05', status: 'error', msg: '网络超时' },
  { time: '10:10', status: 'success' },
  { time: '10:15', status: 'error', msg: '权限不足' },
  { time: '10:20', status: 'success' }
];
```

**需求：** 找出最近一次（最后一条）报错（`status === 'error'`）的日志对象。

**预期结果：** `{ time: '10:15', status: 'error', msg: '权限不足' }`

---

### 第 9 题：嵌套数组查找（`find + some / includes`）

**给定数据：**

```js
const articles = [
  { id: 1, title: 'Vue3 指南', tags: ['Vue', '前端'] },
  { id: 2, title: 'Node 实战', tags: ['后端', 'JS'] },
  { id: 3, title: 'React 进阶', tags: ['React', '前端'] }
];
```

**需求：** 找出第一篇包含 `'React'` 标签的文章标题（`title`）。

**预期结果：** `'React 进阶'`

---

### 第 10 题：结合 `filter` 或索引实现「数组去重」

**给定数据：**

```js
const nums = [10, 20, 10, 30, 20, 40];
```

**需求：** 不使用 `Set`，仅利用 `filter` 配合 `findIndex` 实现数组去重。

**预期结果：** `[10, 20, 30, 40]`

> **提示：** 比较当前元素第一次出现的索引是否等于当前遍历的 `index`。
