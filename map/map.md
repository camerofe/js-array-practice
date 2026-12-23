# JavaScript 数组 `map()` 练习题

## 第 1 题：基础数值加工

给定一个原价数组：

```javascript
const prices = [100, 250, 80, 400]
```

现在全场打 8 折，请使用 `map` 生成一个新的折后价格数组。

## 第 2 题：提取对象特定属性

给定用户列表：

```javascript
const users = [
  { id: 1, name: '张三', age: 25 },
  { id: 2, name: '李四', age: 30 },
  { id: 3, name: '王五', age: 28 }
];
```

请使用 `map` 提取出所有用户的 `name`，生成 `['张三', '李四', '王五']`。

## 第 3 题：格式化输出字符串（结合索引 index）

给定任务列表 `const tasks = ['买牛奶', '写代码', '去健身']`，请使用 `map` 生成带序号的字符串数组：

```javascript
['1. 买牛奶', '2. 写代码', '3. 去健身']
```

## 第 4 题：适配下拉选择框（Select）组件数据结构

后端返回了城市列表：

```javascript
const cities = [
  { cityCode: '010', cityName: '北京' },
  { cityCode: '021', cityName: '上海' },
  { cityCode: '020', cityName: '广州' }
];
```

前端 UI 组件库要求的数据格式必须为 `{ label: '北京', value: '010' }`。请使用 `map` 完成转换。

> 提示：注意箭头函数直接返回对象字面量时的括号写法。

## 第 5 题：为列表数据追加计算状态字段

给定学生成绩数组：

```javascript
const students = [
  { name: '小明', score: 85 },
  { name: '小红', score: 52 },
  { name: '小刚', score: 91 }
];
```

请使用 `map` 返回一个新数组，保留原有所有属性，并新增一个布尔值属性 `isPassed`（分数大于等于 60 为 `true`，否则为 `false`）。

## 第 6 题：渲染简单 HTML 模板字符串

给定导航菜单数据：

```javascript
const navs = [
  { title: '首页', url: '/home' },
  { title: '产品', url: '/products' },
  { title: '关于', url: '/about' }
];
```

请使用 `map` 将其转换为对应的 `<a>` 标签字符串数组，例如：`['<a href="/home">首页</a>', ...]`。

## 第 7 题：不可变数据更新（React / Vue 状态管理高频）

给定购物车数组：

```javascript
const cart = [
  { id: 101, name: '机械键盘', count: 1 },
  { id: 102, name: '无线鼠标', count: 2 },
  { id: 103, name: '显示器', count: 1 }
];
```

现在用户点击了 id 为 102 的商品的"加号"按钮。请使用 `map` 生成一个新的购物车数组，仅将 `id === 102` 的商品 `count` 加 1，其他商品保持原样，且不能修改原数组中的任何对象。

## 第 8 题：嵌套二维数组处理

给定一个二维矩阵数组：

```javascript
const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];
```

请使用 `map` 计算出每一行子数组的平均值，最终返回 `[2, 5, 8]`。

> 提示：可结合 `reduce` 或循环计算单行总和。

## 第 9 题：链式组合调用（filter + map）

给定商品列表：

```javascript
const products = [
  { name: 'iPhone', price: 6000, inStock: true },
  { name: 'iPad', price: 3500, inStock: false },
  { name: 'MacBook', price: 12000, inStock: true },
  { name: 'AirPods', price: 1200, inStock: false }
];
```

请筛选出所有有库存（`inStock: true`）的商品，并将它们的名称全部转为大写字母，最终返回 `['IPHONE', 'MACBOOK']`。

## 第 10 题：经典面试陷阱排查与修复

有一位开发者想把字符串数字数组转成真正的整数数组，写了如下代码：

```javascript
const result = ['10', '20', '30'].map(parseInt);
```

运行后却得到了意想不到的 `[10, NaN, NaN]`。请写出正确的 `map` 调用方式，使其返回 `[10, 20, 30]`（并在心里思考一下原代码出错的原因）。
