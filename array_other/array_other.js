// 1.
const basicTags = ['HTML', 'CSS'];
const advancedTags = ['React', 'Next.js'];
const allTags = [...basicTags, 'JavaScript', ...advancedTags];
console.log(allTags);

// 2.
const ranking = ['冠军：张三', '亚军：李四', '季军：王五', '第四名：赵六'];
const [winner, ...restPlayers] = ranking;
console.log(winner, restPlayers);

//3.
const apiResponse = ['200 OK', { total: 50 }];
const [, data, msg = '请求成功'] = apiResponse;
console.log(data, msg);


//4.
const temperatures = [18.5, 22.0, 15.2, 26.8, 19.4];
const diff = (Math.max(...temperatures) - Math.min(...temperatures)).toFixed(1);
console.log(diff);



//5.
const filePath = '/users/camerofe/projects/js-array-practice/README.md';
const filename = filePath.split("/").at(-1);
console.log(filename);


//6.
const scores = [72, 95, 88, 64, 91];
const second = [...scores].sort((a, b) => a - b).at(-2);
console.log(second);


//7.
const tasks = [
    { id: 1, title: '配置双机 Git', done: true },
    { id: 2, title: '学习 at 和 with', done: false },
    { id: 3, title: '上传第 6 套代码', done: false }
];

const updatedTasks = tasks.with(1, { id: 2, title: '学习 at 和 with', done: true });
console.log(updatedTasks);


//8.
const chatHistory = ['你好', '在吗？', '刚才发错了，撤回中...'];
const upChatHistory = chatHistory.with(-1, '这是修正后的最新消息');
console.log(upChatHistory);

//9.
const users = [
    { id: 101, name: 'Alice', vip: false },
    { id: 102, name: 'Bob', vip: false },
    { id: 103, name: 'Charlie', vip: false }
];
let idx = users.findIndex(item => item.id === 102);
const newUsers = users.with(idx, { ...users[idx], vip: true });
console.log(newUsers);


// 10
const listA = [1, 2, 3];
const listB = [3, 4, 5];

function mergeUnique(arr1, arr2) {
    return [...new Set([...arr1, ...arr2])];
}

const [head, ...tail] = mergeUnique(listA, listB);
console.log(head, tail);





