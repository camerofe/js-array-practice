# JavaScript 数组核心方法：`some` + `every` 专项练习

> 共 10 题，分为「基础校验」「进阶业务」「复杂与嵌套结构」三个模块，训练存在性判断、全量校验及与其他数组方法的组合使用。

## 知识速览

| 方法 | 作用 | 返回值 | 逻辑语义 |
| --- | --- | --- | --- |
| `some` | 判断是否有**至少一个**元素满足条件 | 布尔值 | 存在（∃） |
| `every` | 判断是否**全部**元素满足条件 | 布尔值 | 全量（∀） |

```js
const hasAny = arr.some((item, index, array) => boolean);
const isAll  = arr.every((item, index, array) => boolean);
```

- 两者都**不修改原数组**，且找到结果后会短路（不必遍历完整个数组）。
- 空数组：`some()` 返回 `false`，`every()` 返回 `true`。
- 常与其他方法组合：`filter + some`（敏感词排查）、`filter + every`（全科优秀）、`every` 嵌套 `every`（二维数组校验）。

## 题目目录

| 题号 | 模块 | 题目 | 核心考点 |
| :---: | --- | --- | --- |
| 1 | 基础校验 | 购物车缺货预警（`some`） | `some` 存在性判断 |
| 2 | 基础校验 | 考试全员及格校验（`every`） | `every` 全量校验 |
| 3 | 基础校验 | 表格「全选」复选框状态联动（`every`） | `every` 状态联动 |
| 4 | 进阶业务 | 表单必填项完整性校验（`every`） | `every` + `.trim()` |
| 5 | 进阶业务 | 管理员权限交叉验证（`some + includes`） | `some` + `includes()` |
| 6 | 进阶业务 | 密码强度多规则校验（`every`） | `every` + 规则函数数组 |
| 7 | 复杂与嵌套结构 | 批量文件上传状态检查（`some + every`） | 双状态并行判断 |
| 8 | 复杂与嵌套结构 | 筛选「全科优秀」的学生（`filter + every`） | `filter` 与 `every` 组合 |
| 9 | 复杂与嵌套结构 | 排查包含「敏感词」的评论（`filter + some`） | `filter` 与 `some` 组合 |
| 10 | 复杂与嵌套结构 | 矩阵数据有效性检查（`every` 嵌套 `every`） | 二维嵌套校验 |

---

## 一、基础校验（`some` / `every`）

### 第 1 题：购物车缺货预警（`some`）

**给定数据：**

```js
const cart = [
  { name: '键盘', price: 299, stock: 12 },
  { name: '鼠标', price: 99, stock: 0 },
  { name: '显示器', price: 1299, stock: 5 }
];
```

**需求：** 判断购物车中是否包含库存（`stock`）为 0 的商品，以便在结算按钮上提示「部分商品缺货」。

**预期结果：** `true`

---

### 第 2 题：考试全员及格校验（`every`）

**给定数据：**

```js
const scores = [78, 85, 62, 90, 59, 88];
```

**需求：** 判断该班级是否所有学生的成绩都及格了（`>= 60`）。

**预期结果：** `false`

---

### 第 3 题：表格「全选」复选框状态联动（`every`）

**给定数据：**

```js
const todoList = [
  { id: 1, text: '学习 map', checked: true },
  { id: 2, text: '学习 filter', checked: true },
  { id: 3, text: '学习 some', checked: true }
];
```

**需求：** 判断列表中的所有项是否都处于勾选状态（`checked: true`），以此决定顶部的「全选」按钮是否亮起。

**预期结果：** `true`

---

## 二、进阶业务（表单与权限校验）

### 第 4 题：表单必填项完整性校验（`every`）

**给定数据：**

```js
const formFields = [
  { field: 'username', label: '用户名', value: 'admin', required: true },
  { field: 'email', label: '邮箱', value: 'test@example.com', required: true },
  { field: 'bio', label: '个人简介', value: '', required: false },
  { field: 'phone', label: '手机号', value: '   ', required: true }
];
```

**需求：** 校验所有必填项（`required: true`）是否都已填写了有效内容（注意：纯空格 `'   '` 算未填写，需用 `.trim()` 处理；非必填项为空不影响结果）。

**预期结果：** `false`（因为手机号只有空格）

---

### 第 5 题：管理员权限交叉验证（`some + includes`）

**给定数据：**

```js
const userRoles = ['editor', 'viewer', 'contributor'];
const allowedRoles = ['admin', 'superadmin', 'editor'];
```

**需求：** 只要当前用户的角色（`userRoles`）中有任意一个在允许访问的列表（`allowedRoles`）中，就放行。判断是否允许访问。

**预期结果：** `true`

---

### 第 6 题：密码强度多规则校验（`every`）

**给定数据：**

```js
const password = 'User1234';
const rules = [
  pwd => pwd.length >= 8,          // 长度至少8位
  pwd => /[A-Z]/.test(pwd),        // 包含大写字母
  pwd => /[0-9]/.test(pwd),        // 包含数字
  pwd => !pwd.includes(' ')        // 不能包含空格
];
```

**需求：** 利用 `rules` 规则函数数组，判断 `password` 是否同时满足所有安全规则。

**预期结果：** `true`

---

## 三、复杂与嵌套结构（组合技）

### 第 7 题：批量文件上传状态检查（`some + every`）

**给定数据：**

```js
const files = [
  { name: '简历.pdf', size: 1024, status: 'done' },
  { name: '作品集.zip', size: 51200, status: 'uploading' },
  { name: '头像.png', size: 512, status: 'done' }
];
```

**需求：** 请写出两个判断结果：

1. `hasError`：是否有任何文件上传失败（`status === 'error'`）？
2. `isAllDone`：是否所有文件都已上传完成（`status === 'done'`）？

**预期结果：** `hasError` 为 `false`，`isAllDone` 为 `false`

---

### 第 8 题：筛选「全科优秀」的学生（`filter + every`）

**给定数据：**

```js
const students = [
  { name: '小明', grades: [88, 92, 85] },
  { name: '小红', grades: [95, 91, 98] },
  { name: '小刚', grades: [76, 89, 90] }
];
```

**需求：** 找出每一门功课都大于等于 85 分的学生，返回他们的名字数组。

**预期结果：** `['小明', '小红']`

---

### 第 9 题：排查包含「敏感词」的评论（`filter + some`）

**给定数据：**

```js
const bannedWords = ['广告', '代购', '刷单'];
const comments = [
  { id: 1, text: '这个产品非常好用！' },
  { id: 2, text: '专业代购，欢迎私聊' },
  { id: 3, text: '物流很快，五星好评' },
  { id: 4, text: '兼职刷单日结，加微信' }
];
```

**需求：** 过滤出包含任意一个敏感词（`bannedWords`）的违规评论对象。

**预期结果：** `[{ id: 2, text: '专业代购，欢迎私聊' }, { id: 4, text: '兼职刷单日结，加微信' }]`

---

### 第 10 题：矩阵（二维数组）数据有效性检查（`every` 嵌套 `every`）

**给定数据：**

```js
const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 0, 9]
];
```

**需求：** 检查这个二维数组中的每一个数字是否都严格大于 0。

**预期结果：** `false`（因为包含 0）
