// 1. 
const nums = [-4, -1, 0, 2, 5, 8, 11, 14];
const newNums = nums.filter(val => val > 0 && val % 2 == 0);
console.log(newNums);

//2.
const words = ['cat', 'elephant', 'dog', 'tiger', 'ant', 'giraffe'];
const shortWords = words.filter(val => val.length > 4);
console.log(shortWords);

//3.
const rawTags = ['前端', '', 'JavaScript', null, '   ', undefined, 'Vue', false];
const realval = rawTags.filter(val => Boolean(val) && val.trim() != '');
console.log(realval);

//4.
const articles = [
    { id: 'a1', title: 'ES6 入门' },
    { id: 'a2', title: '深入理解闭包' },
    { id: 'a3', title: '异步编程指南' }
];
const newArticles = articles.filter(val => val.id != 'a2');
console.log(newArticles);

// 5.
const items = [
    { name: '无线耳机', category: '数码', price: 299, rating: 4.8 },
    { name: '机械键盘', category: '数码', price: 599, rating: 4.5 },
    { name: '人体工学椅', category: '家具', price: 1299, rating: 4.9 },
    { name: '桌面台灯', category: '数码', price: 159, rating: 4.2 },
    { name: '显示器支架', category: '数码', price: 249, rating: 4.7 }
];
const filterItems = items.filter(val => val.category === '数码' && val.price <= 500 && val.rating >= 4.6);
console.log(filterItems);

// 6.
const contacts = [
    { name: 'Zhang San', email: 'zhangsan@example.com' },
    { name: 'Li Si', email: 'lisi@work.org' },
    { name: 'Wang Wu', email: 'wang_san@gmail.com' }
];
const keyword = 'SAN';
const keepContacts = contacts.filter(val =>
    val.name.toLowerCase().includes(keyword.toLowerCase()) || val.email.toLowerCase().includes(keyword.toLowerCase()));
console.log(keepContacts);

// 7.
const posts = [
    { title: 'React 19 新特性', tags: ['React', '前端', 'Hooks'] },
    { title: 'Python 数据分析', tags: ['Python', 'AI'] },
    { title: 'Node.js 性能优化', tags: ['Node', '后端', '性能'] },
    { title: 'Vue 3 组合式 API', tags: ['Vue', '前端'] }
];
const frontPosts = posts.filter(val => val.tags.includes('前端'));
console.log(frontPosts);


//8.
const letters = ['a', 'b', 'c', 'd', 'e', 'f', 'g'];
const evenLetters = letters.filter((val, idx) => idx % 2 == 0);
console.log(evenLetters);


// 9.
const arr = [1, 2, 2, 3, 4, 4, 4, 5, 1];
const unique = arr.filter((val, idx, arr) => arr.indexOf(val) == idx);
console.log(unique);

// 10
const allUsers = [
    { id: 101, name: 'Alice' },
    { id: 102, name: 'Bob' },
    { id: 103, name: 'Charlie' },
    { id: 104, name: 'David' }
];

const blacklistIds = [102, 104];
const blacklistSet = new Set(blacklistIds);
const normalUsers = allUsers.filter(val => !blacklistSet.has(val.id));
console.log(normalUsers);