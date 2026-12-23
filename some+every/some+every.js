// 1.
const cart = [
    { name: '键盘', price: 299, stock: 12 },
    { name: '鼠标', price: 99, stock: 0 },
    { name: '显示器', price: 1299, stock: 5 }
];
let out = cart.some(val => val.stock === 0);
console.log(out);

// 2.
const scores = [78, 85, 62, 90, 59, 88];
const allPass = scores.every(val => val >= 60);
console.log(allPass);

//3.
const todoList = [
    { id: 1, text: '学习 map', checked: true },
    { id: 2, text: '学习 filter', checked: true },
    { id: 3, text: '学习 some', checked: true }
];
const allChecked = todoList.every(val => val.checked);
console.log(allChecked);

// 4.
const formFields = [
    { field: 'username', label: '用户名', value: 'admin', required: true },
    { field: 'email', label: '邮箱', value: 'test@example.com', required: true },
    { field: 'bio', label: '个人简介', value: '', required: false },
    { field: 'phone', label: '手机号', value: '   ', required: true }
];

let res = formFields.filter(val => val.required).every(val => val.value.trim());
console.log(res);

//5. 
// 只要当前用户的角色（userRoles）中有任意一个在允许访问的列表（allowedRoles）中，就放行。判断是否允许访问。
const userRoles = ['editor', 'viewer', 'contributor'];
const allowedRoles = ['admin', 'superadmin', 'editor'];

let someAllowRes = userRoles.some(val => allowedRoles.includes(val));
console.log(someAllowRes);


// 6.
const password = 'User1234';
const rules = [
    pwd => pwd.length >= 8,          // 长度至少8位
    pwd => /[A-Z]/.test(pwd),        // 包含大写字母
    pwd => /[0-9]/.test(pwd),        // 包含数字
    pwd => !pwd.includes(' ')        // 不能包含空格
];

const rulesRes = rules.every(val => val(password));
console.log(rulesRes);

// 7.
const files = [
    { name: '简历.pdf', size: 1024, status: 'done' },
    { name: '作品集.zip', size: 51200, status: 'uploading' },
    { name: '头像.png', size: 512, status: 'done' }
];

const hasError = files.some(val => val.status === 'error');
const isAllDone = files.every(val => val.status === 'done');
console.log(hasError, isAllDone);

// 8.
const students = [
    { name: '小明', grades: [88, 92, 85] },
    { name: '小红', grades: [95, 91, 98] },
    { name: '小刚', grades: [76, 89, 90] }
];

const stuArr = students.filter(val => val.grades.every(item => item >= 85)).map(val => val.name);
console.log(stuArr);


// 9.
const bannedWords = ['广告', '代购', '刷单'];
const comments = [
    { id: 1, text: '这个产品非常好用！' },
    { id: 2, text: '专业代购，欢迎私聊' },
    { id: 3, text: '物流很快，五星好评' },
    { id: 4, text: '兼职刷单日结，加微信' }
];
const illegalObj = comments.filter(val => bannedWords.some(item => val.text.includes(item)));
console.log(illegalObj);

//10
const matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 0, 9]
];

const allGtZero = matrix.every(val => val.every(
    item => item > 0
));
console.log(allGtZero);