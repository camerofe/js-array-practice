// 1.
const departments = [
    { name: '研发部', members: ['Alice', 'Bob'] },
    { name: '设计部', members: ['Charlie'] },
    { name: '市场部', members: ['David', 'Eve', 'Frank'] }
];

const emps = departments.flatMap(item => item.members);
console.log(emps);


// 2.
const orders = [
    { orderId: 'A01', items: [{ name: '咖啡', qty: 2 }, { name: '三明治', qty: 1 }] },
    { orderId: 'A02', items: [{ name: '拿铁', qty: 1 }] }
];

const allGoods = orders.flatMap(val => val.items).map(item => `${item.name} x${item.qty}`);
console.log(allGoods);


// 3.
const nums = [1, 2, 3, 4, 5, 6];
const filterMapNums = nums.flatMap(val => val % 2 == 0 ? [val * 10] : []);
console.log(filterMapNums);

//4.
const products = [
    { name: '鼠标', price: 99 },
    { name: '显示器', price: 1299 },
    { name: '键盘', price: 299 }
];
const sortedProducts = [...products].sort((a, b) => b.price - a.price);
console.log(sortedProducts);

// 5.
const candidates = [
    { name: '张三', score: 85, age: 25 },
    { name: '李四', score: 92, age: 28 },
    { name: '王五', score: 85, age: 22 },
    { name: '赵六', score: 92, age: 24 }
];

const sortedCandidates = [...candidates].sort((a, b) => b.score - a.score || a.age - b.age);
console.log(sortedCandidates);

//6.
const names = ['张伟', '李娜', '王芳', '陈静'];
const sortedNames = [...names].sort((a, b) => a.localeCompare(b, 'zh-CN'));
console.log(sortedNames);


// 7.
const rawParams = {
    keyword: '手机',
    category: '',
    minPrice: 0,
    maxPrice: null,
    brand: undefined
};

const cleanRowParams = Object.entries(rawParams).filter(val => Boolean(val[1]) || val[1] === 0);
const cleParamsObj = Object.fromEntries(cleanRowParams);
console.log(cleParamsObj);


// 8.
const priceMap = {
    apple: 10,
    banana: 6,
    cherry: 30
};

const outPriceMap = Object.fromEntries(Object.entries(priceMap).map(item => [item[0], item[1] * 0.5]));
console.log(outPriceMap);

// 9.
const courses = [
    { title: 'JS 入门', tags: ['JS', '基础'] },
    { title: 'React 实战', tags: ['JS', 'React', '前端'] },
    { title: 'Vue 全家桶', tags: ['JS', 'Vue', '前端'] }
];

const wordObj = courses.flatMap(val => val.tags).reduce((acc, cur) => {
    acc[cur] ? acc[cur]++ : acc[cur] = 1;
    return acc;
}, {});
const words = Object.entries(wordObj).sort((a, b) => b[1] - a[1]);
const topWords = words.slice(0, 2).map(val => val[0]);
console.log(topWords);



// 10.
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

const maxSalarys = Object.fromEntries(
    Object.entries(company).map(([dept, list]) =>
        [dept, list.reduce((max, cur) => cur.salary > max.salary ? cur : max).name]
    )
)

console.log(maxSalarys);







