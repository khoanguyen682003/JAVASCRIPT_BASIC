let a = Number(prompt('Nhập số hạng thứ nhất'))
let b = Number(prompt('Nhập số hạng thứ hai'))
let total = (a,b) => console.log(`Tổng 2 số ${a} + ${b} = ${a+b}`);
let minus = (a,b) => console.log(`Hiệu 2 số ${a} - ${b} = ${a-b}`);
let equal = (a,b) => console.log(`Tích 2 số ${a} * ${b} = ${a*b}`);
let devide = (a,b) => console.log(`Thương 2 số ${a} / ${b} = ${a/b}`);
let math = (a,b) => {
    total(a,b)
    minus(a,b)
    equal(a,b)
    devide(a,b)
}
math(a,b)

// dùng kiểu hàm này giải bài tập tính giai thừa nhé