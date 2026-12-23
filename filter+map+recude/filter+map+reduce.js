const products = [
    { id: 1, name: '机械键盘', price: 299, category: '数码', stock: 15, rating: 4.8 },
    { id: 2, name: '无线鼠标', price: 129, category: '数码', stock: 0, rating: 4.5 },
    { id: 3, name: '人体工学椅', price: 1299, category: '办公', stock: 5, rating: 4.9 },
    { id: 4, name: '咖啡杯', price: 39, category: '生活', stock: 50, rating: 4.2 },
    { id: 5, name: '显示器支架', price: 199, category: '办公', stock: 8, rating: 4.6 },
    { id: 6, name: '降噪耳机', price: 899, category: '数码', stock: 0, rating: 4.7 }
];

// 1.
const goodNames = products.filter(val => val.stock > 0).map(val => val.name);
console.log(goodNames);


// 2.
const series = products.filter(val => val.category == '数码' && val.stock > 0).map(
    val => {
        return {
            'name': val.name,
            'discountPrice': val.price * 8 / 10
        }
    }
)
console.log(series);

// 3. // 筛选出评分（rating）大于等于 4.7 的商品，格式化为字符串 '商品名 (评分分)'
const ratingArr = products.filter(val => val.rating >= 4.7).map(val => `${val.name} (${val.rating}分)`);
console.log(ratingArr);


// 4.计算所有 '办公' 类商品的总库存价值（单价 price × 库存 stock 的总和）。
// 预期输出：8087（即 1299 * 5 + 199 * 8）
const workPrice = products.filter(val => val.category == '办公').reduce(
    (acc, cur) => {
        return acc + cur.price * cur.stock;
    },
    0)
console.log(workPrice);



// 5.统计缺货商品总数:
// 需求：使用 reduce（不准用 .length）统计库存为 0 的商品一共有多少件。
const oos = products.reduce((acc, cur) => {
    if (!cur.stock) {
        acc++;
    }
    return acc;
}, 0);
console.log(oos);



// 6.计算有货商品的平均分
// • 需求：先过滤出有库存的商品，再计算它们的平均评分（rating），保留两位小数。
// • 预期输出：4.63（提示：利用 reduce 的第 4 个参数 array 获取过滤后的长度）
let total = 0;
const avg = products.filter(val => val.stock > 0).reduce(
    (acc, cur, idx, arr) => {
        total = acc + cur.rating;
        if (idx < arr.length - 1) {
            return total;
        } else {

            return (total / arr.length).toFixed(2);
        }
    }, 0
);
console.log(avg);

// 7.按分类统计商品数量
// • 需求：统计每个分类（category）下各有多少款商品，返回一个对象。
// • 预期输出：{ 数码: 3, 办公: 2, 生活: 1 }
const cateObj = products.reduce((acc, cur) => {
    acc[cur.category] ? acc[cur.category]++ : acc[cur.category] = 1;
    return acc;
}, {});
console.log(cateObj);


// 8.
const posts = [
    { title: '文章1', tags: ['JS', '前端'] },
    { title: '文章2', tags: ['Vue', 'JS', '工程化'] },
    { title: '文章3', tags: ['前端', 'CSS'] }
];

const uniqueTags = posts.reduce((acc, cur) => {
    acc.push(...cur.tags);
    return [...new Set(acc)];
}, []);
console.log(uniqueTags);


const cart = [
    { name: '笔记本', price: 15, count: 2, selected: true },
    { name: '钢笔', price: 45, count: 1, selected: false },
    { name: '台灯', price: 89, count: 1, selected: true },
    { name: '橡皮', price: 3, count: 5, selected: true }
];
// 9.
// • 需求：只结算 selected 为 true 的商品；如果单品总价（price * count）满 50 元，该项立减 10 元。计算最终购物车总金额。
// • 预期输出：124（笔记本 30 + 台灯 79 + 橡皮 15）
const totalPrice = cart.filter(val => val.selected).reduce((acc, cur) => {
    let total = cur.count * cur.price;
    return acc + (total >= 50 ? total - 10 : total);
}, 0);
console.log(totalPrice);



// 10.
const orders = [
    { user: '张三', amount: 120, status: 'completed' },
    { user: '李四', amount: 300, status: 'cancelled' },
    { user: '张三', amount: 250, status: 'completed' },
    { user: '王五', amount: 80, status: 'completed' },
    { user: '李四', amount: 150, status: 'completed' }
];
const reduceObj = {};
const vipUser = orders.filter(val => val.status === 'completed').reduce((acc, cur) => {
    reduceObj[cur.user] ? reduceObj[cur.user] += cur.amount : reduceObj[cur.user] = cur.amount;
    if (reduceObj[cur.user] > 200 && !acc.includes(cur.user)) {
        acc.push(cur.user);
    }
    return acc;
}, []);
console.log(vipUser);