// 1.
const nums = [2, 3, 4, 5];
const res = nums.reduce((acc, cur) => {
    return acc * cur;
}, 1);
console.log(res);

// 2.
const scores = [45, 88, 92, 67, 100, 73];
const max = scores.reduce((acc, cur) => {
    return acc > cur ? acc : cur;
});
console.log(max);

// 3.
const cart = [
    { name: '机械键盘', price: 300, count: 2 },
    { name: '鼠标垫', price: 50, count: 3 },
    { name: '数据线', price: 25, count: 4 }
];
const total = cart.reduce((acc, cur) => {
    return acc + cur.price * cur.count;
}, 0);
console.log(total);

// 4.
const votes = ['apple', 'banana', 'apple', 'orange', 'banana', 'apple'];
const allVotes = votes.reduce((acc, cur) => {
    cur in acc ? acc[cur]++ : acc[cur] = 1;
    return acc;
}, {});

console.log(allVotes);

// 5.
const users = [
    { id: 'u1', name: 'Alice', role: 'admin' },
    { id: 'u2', name: 'Bob', role: 'user' }
];

const usersObj = users.reduce((acc, cur) => {
    acc[cur.id] = cur;
    return acc;
}, {});

console.log(usersObj);

// 6.
const staff = [
    { name: '张三', dept: '研发部' },
    { name: '李四', dept: '设计部' },
    { name: '王五', dept: '研发部' },
    { name: '赵六', dept: '市场部' }
];
const staffByGroup = staff.reduce((acc, cur) => {
    cur.dept in acc ? acc[cur.dept].push(cur) : acc[cur.dept] = [cur];
    return acc;
}, {});
console.log(staffByGroup);

// 7.
const query = 'name=zhangsan&age=25&city=tokyo';
const queryObj = query.split("&").reduce((acc, cur) => {
    let paras = cur.split("=");
    acc[paras[0]] = paras[1];
    return acc;
}, {});

console.log(queryObj);


// 8.
const nested = [[1, 2], [3, 4], [5, 6]];
const flatNested = nested.reduce((acc, cur) => {
    acc.push(...cur);
    return acc;
}, []);
console.log(flatNested);


// 9.
const numbers = [1, 2, 3, 4, 5, 6];
const evenTotals = numbers.reduce((acc, cur) => {
    cur % 2 == 0 && acc.push(cur * 10);
    return acc;
}, []);
console.log(evenTotals);

//10.
const tags = [
    { id: 1, label: 'JS' },
    { id: 2, label: 'CSS' },
    { id: 1, label: 'JS' },
    { id: 3, label: 'HTML' }
];

const unique = new Set();
const uniqueTags = tags.reduce((acc, cur) => {
    if (!unique.has(cur.id)) {
        acc.push(cur);
        unique.add(cur.id);
    }
    return acc;
}, []);
console.log(uniqueTags);
