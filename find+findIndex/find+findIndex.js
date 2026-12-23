const users = [
    { id: 101, name: 'Alice', role: 'admin', active: true },
    { id: 102, name: 'Bob', role: 'editor', active: false },
    { id: 103, name: 'Charlie', role: 'editor', active: true },
    { id: 104, name: 'David', role: 'viewer', active: true }
];

// 1.
const obj1 = users.find(val => val.id === 103);
console.log(obj1);

//2.找出第一个角色为 'editor' 且 处于激活状态（active: true）的用户名（name）
const uname = users.find(val => val.role === 'editor' && val.active)?.name;
console.log(uname);


// 3.找到用户 'Bob' 在 users 数组中的索引位置。
const bobIdx = users.findIndex(val => val.name === 'Bob');
console.log(bobIdx);

// 4.查找 role 为 'superadmin' 的用户，如果找不到，则返回默认对象 { name: '访客', role: 'guest' }
const superuser = users.find(val => val.role === 'superadmin') ?? { name: '访客', role: 'guest' };
console.log(superuser);

// 5.
let tags = ['HTML', 'CSS', 'jQuery', 'JavaScript', 'React'];
let targetIdx = tags.findIndex(val => val == 'jQuery');
if (targetIdx > -1) {
    tags.splice(targetIdx, 1);
}
console.log(tags);

// 6.
const todos = [
    { id: 1, text: '买牛奶', done: false },
    { id: 2, text: '写周报', done: false },
    { id: 3, text: '看电影', done: false }
];
const tdIdx = todos.findIndex(val => val.id === 2);
todos[tdIdx] = { id: 2, text: '写周报（已完成）', done: true };
console.log(todos);

// 7.
const insertIdx = todos.findIndex(val => val.id === 1);
todos.splice(insertIdx + 1, 0, { id: 4, text: '取快递', done: false });
console.log(todos);

// 8.
const logs = [
    { time: '10:00', status: 'success' },
    { time: '10:05', status: 'error', msg: '网络超时' },
    { time: '10:10', status: 'success' },
    { time: '10:15', status: 'error', msg: '权限不足' },
    { time: '10:20', status: 'success' }
];

const lastObj = logs.toReversed().find(val => val.status === 'error');
console.log(lastObj);

// 9.
const articles = [
    { id: 1, title: 'Vue3 指南', tags: ['Vue', '前端'] },
    { id: 2, title: 'Node 实战', tags: ['后端', 'JS'] },
    { id: 3, title: 'React 进阶', tags: ['React', '前端'] }
];
// 找出第一篇包含 'React' 标签的文章标题（title）
const title = articles.find(val => val.tags.includes("React"))?.title;
console.log(title);


// 10.仅利用 filter 配合 findIndex（提示：比较当前元素第一次出现的索引是否等于当前遍历的 index），实
// 现数组去重。
const nums = [10, 20, 10, 30, 20, 40];
const unique = nums.filter((val, idx, arr) => idx === arr.findIndex(item => item === val));
console.log(unique);