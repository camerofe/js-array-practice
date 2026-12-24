# JavaScript 数组进阶练习：`flatMap` + `sort` + 数组转换

> 共 10 题，分为「数据降维」「排序艺术」「对象与数组双向转换」「终极综合实战」四个模块，训练扁平化映射、不可变排序与 `Object.entries` / `Object.fromEntries` 的实战能力。

## 知识速览

| 方法 / API | 作用 | 关键注意点 |
| --- | --- | --- |
| `flatMap` | 先 `map` 再拍平一层 | 只能降维一层；回调返回 `[]` 可实现「筛选 + 映射」一步到位 |
| `flat(depth)` | 按指定深度拍平数组 | 默认深度为 `1` |
| `sort` | 排序数组 | **会原地修改原数组**；数字排序必须传 `(a, b) => a - b` |
| `toSorted` / `[...arr].sort` | 不可变排序 | 返回新数组，不修改原数组 |
| `Object.entries` | 对象 → 键值对数组 `[[k, v], ...]` | 便于对对象使用数组方法 |
| `Object.fromEntries` | 键值对数组 → 对象 | 与 `Object.entries` 互为逆向 |

```js
// 筛选 + 映射一步到位（flatMap 替代 filter + map）
const result = arr.flatMap(n => (n % 2 === 0 ? [n * 10] : []));

// 不可变多条件排序：先按 score 降序，相同则按 age 升序
const sorted = [...list].sort((a, b) => b.score - a.score || a.age - b.age);

// 中文按拼音排序
names.sort((a, b) => a.localeCompare(b, 'zh-CN'));
```

## 题目目录

| 题号 | 模块 | 题目 | 核心考点 |
| :---: | --- | --- | --- |
| 1 | 数据降维 | 跨部门提取所有员工名单（基础降维） | `flatMap` 基础降维 |
| 2 | 数据降维 | 拆解订单中的所有商品（`flatMap + map` 进阶） | 嵌套数组提取 + 格式化 |
| 3 | 数据降维 | 筛选与映射一步到位（`flatMap` 替代 `filter + map`） | 回调返回 `[]` 实现过滤 |
| 4 | 排序艺术 | 商品价格排行榜（不可变降序） | 不可变排序 |
| 5 | 排序艺术 | 电商多条件综合排序（核心高频！） | 多条件比较器 |
| 6 | 排序艺术 | 中文姓名按拼音首字母排序 | `localeCompare` |
| 7 | 对象与数组双向转换 | 清洗接口请求参数（过滤空值属性） | `entries` + `fromEntries`（保留 `0`） |
| 8 | 对象与数组双向转换 | 购物车对象批量打折（修改对象的 Value） | 批量转换对象值 |
| 9 | 终极综合实战 | 课程标签词频统计 Top 2 | `flatMap + reduce + entries + sort` |
| 10 | 终极综合实战 | 部门最高薪资人员汇总表 | `Object.entries + sort + Object.fromEntries` |

---

## 一、数据降维：`flatMap()` 与 `flat()`

### 第 1 题：跨部门提取所有员工名单（基础降维）

**给定数据：**

```js
const departments = [
  { name: '研发部', members: ['Alice', 'Bob'] },
  { name: '设计部', members: ['Charlie'] },
  { name: '市场部', members: ['David', 'Eve', 'Frank'] }
];
```

**需求：** 使用 `flatMap()` 一次性提取所有部门的员工名字，合并为一个一维数组。

**预期结果：** `['Alice', 'Bob', 'Charlie', 'David', 'Eve', 'Frank']`

---

### 第 2 题：拆解订单中的所有商品（`flatMap + map` 进阶）

**给定数据：**

```js
const orders = [
  { orderId: 'A01', items: [{ name: '咖啡', qty: 2 }, { name: '三明治', qty: 1 }] },
  { orderId: 'A02', items: [{ name: '拿铁', qty: 1 }] }
];
```

**需求：** 提取所有订单里的商品，并格式化为 `'商品名 x数量'` 的一维字符串数组。

**预期结果：** `['咖啡 x2', '三明治 x1', '拿铁 x1']`

---

### 第 3 题：筛选与映射一步到位（`flatMap` 替代 `filter + map`）

**给定数据：**

```js
 const nums = [1, 2, 3, 4, 5, 6];
```

**需求：** 只保留偶数，并将保留下来的偶数乘以 10。要求仅使用一次 `flatMap()` 实现。

**预期结果：** `[20, 40, 60]`

> **提示：** 在回调中，偶数返回 `[n * 10]`，奇数返回空数组 `[]`。

---

## 二、排序艺术：`sort()` 与不可变排序

### 第 4 题：商品价格排行榜（不可变降序）

**给定数据：**

```js
const products = [
  { name: '鼠标', price: 99 },
  { name: '显示器', price: 1299 },
  { name: '键盘', price: 299 }
];
```

**需求：** 按价格（`price`）从高到低排序，且不能修改原数组 `products`（可用 `[...products].sort(...)` 或 `toSorted(...)`）。

**预期结果：** `显示器(1299) -> 键盘(299) -> 鼠标(99)`，且原数组顺序不变。

---

### 第 5 题：电商多条件综合排序（核心高频！）

**给定数据：**

```js
const candidates = [
  { name: '张三', score: 85, age: 25 },
  { name: '李四', score: 92, age: 28 },
  { name: '王五', score: 85, age: 22 },
  { name: '赵六', score: 92, age: 24 }
];
```

**需求：** 先按分数（`score`）从高到低排；如果分数相同，则按年龄（`age`）从小到大（更年轻的排前面）排序（不修改原数组）。

**预期结果：** `赵六(92,24) -> 李四(92,28) -> 王五(85,22) -> 张三(85,25)`

---

### 第 6 题：中文姓名按拼音首字母排序

**给定数据：**

```js
const names = ['张伟', '李娜', '王芳', '陈静'];
```

**需求：** 按中文拼音字母顺序（A-Z）升序排列。

**预期结果：** `['陈静', '李娜', '王芳', '张伟']`

> **提示：** 字符串比较可使用 `'a'.localeCompare('b', 'zh-CN')`。

---

## 三、对象与数组双向转换（`Object.entries` + `Object.fromEntries`）

### 第 7 题：清洗接口请求参数（过滤空值属性）

**给定数据：**

```js
const rawParams = {
  keyword: '手机',
  category: '',
  minPrice: 0,
  maxPrice: null,
  brand: undefined
};
```

**需求：** 后端接口要求过滤掉值为 `''`、`null` 或 `undefined` 的字段（注意：数字 `0` 是有效参数，必须保留！），返回一个干净的新对象。

**预期结果：** `{ keyword: '手机', minPrice: 0 }`

---

### 第 8 题：购物车对象批量打折（修改对象的 Value）

**给定数据：**

```js
const priceMap = {
  apple: 10,
  banana: 6,
  cherry: 30
};
```

**需求：** 利用 `Object.entries()` 和 `Object.fromEntries()`，将所有水果的价格打 5 折，返回一个新对象。

**预期结果：** `{ apple: 5, banana: 3, cherry: 15 }`

---

## 四、终极综合实战

### 第 9 题：课程标签词频统计 Top 2（`flatMap + reduce + Object.entries + sort`）

**给定数据：**

```js
const courses = [
  { title: 'JS 入门', tags: ['JS', '基础'] },
  { title: 'React 实战', tags: ['JS', 'React', '前端'] },
  { title: 'Vue 全家桶', tags: ['JS', 'Vue', '前端'] }
];
```

**需求：** 提取所有标签并统计每个标签出现的次数，按出现次数从高到低排序，最后只取排名前 2 的标签名数组。

**预期结果：** `['JS', '前端']`（JS 出现 3 次，前端出现 2 次）

---

### 第 10 题：部门最高薪资人员汇总表（`Object.entries + sort + Object.fromEntries`）

**给定数据：**

```js
const company = {
  tech: [
    { name: 'Tom', salary: 18000 },
    { name: 'Jerry', salary: 25000 }
  ],
  sales: [
    { name: 'Lucy', salary: 15000 },
    { name: 'Lily', salary: 22000 }
  ]
};
```

**需求：** 把对象转换为「每个部门对应最高薪资员工姓名」的新对象。

**预期结果：** `{ tech: 'Jerry', sales: 'Lily' }`
