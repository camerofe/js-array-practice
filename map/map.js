// 1
const prices = [100, 250, 80, 400];
const newPrices = prices.map(val => val * 0.8);
console.log(newPrices);


// 2
const users = [
    { id: 1, name: '张三', age: 25 },
    { id: 2, name: '李四', age: 30 },
    { id: 3, name: '王五', age: 28 }
];
const names = users.map(val => val.name);
console.log(names);

//3.
const tasks = ['买牛奶', '写代码', '去健身'];
const f_tasks = tasks.map((val, idx) => `${idx + 1}.${val}`);
console.log(f_tasks);

//4.
const cities = [
    { cityCode: '010', cityName: '北京' },
    { cityCode: '021', cityName: '上海' },
    { cityCode: '020', cityName: '广州' }
];
const f_cities = cities.map(val => {
    return { "label": val.cityName, "value": val.cityCode };
})
console.log(f_cities);

//5.
const students = [
    { name: '小明', score: 85 },
    { name: '小红', score: 52 },
    { name: '小刚', score: 91 }
];
const newStudents = students.map(val => {
    return {
        "name": val.name,
        "score": val.score,
        "isPassed": val.score >= 60
    }
})
console.log(newStudents);

//6.
const navs = [
    { title: '首页', url: '/home' },
    { title: '产品', url: '/products' },
    { title: '关于', url: '/about' }
];

const nav_htmls = navs.map(val => `<a href="${val.url}">${val.title}</a>`);
console.log(nav_htmls);

//7.
const cart = [
    { id: 101, name: '机械键盘', count: 1 },
    { id: 102, name: '无线鼠标', count: 2 },
    { id: 103, name: '显示器', count: 1 }
];

const newCart = cart.map(val => {
    // let num = val.id == 102 ? val.count++ : val.count;
    return {
        "id": val.id,
        "name": val.name,
        "count": val.id == 102 ? val.count + 1 : val.count
    }
});
console.log(newCart);

// 8
const matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

const avg_matrix = matrix.map(val => {
    return val.reduce((a, b) => a + b, 0) / val.length;
})

console.log(avg_matrix);

// 9
const products = [
    { name: 'iPhone', price: 6000, inStock: true },
    { name: 'iPad', price: 3500, inStock: false },
    { name: 'MacBook', price: 12000, inStock: true },
    { name: 'AirPods', price: 1200, inStock: false }
];

const newProducts = products.filter(val => val.inStock).map(val => val.name.toUpperCase());
console.log(newProducts);

// 10
const result = ['10', '20', '30'].map(val => parseInt(val, 10));
console.log(result);