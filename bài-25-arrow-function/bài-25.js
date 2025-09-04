// tính tổng 2 số 
let a = Number(prompt('Nhập số hạng thứ nhất'))
let b = Number(prompt('Nhập số hạng thứ hai'))
let total = (a,b) => console.log(`Tổng 2 số ${a} + ${b} = ${a+b}`);
total(a,b)
total(543,545)
total(11232,765)
// Bài tập 1 nhóm các lệnh trong arrow function: hiệu, tích, thương 2 số
let math = (a,b) => {
    console.log(`Hiệu 2 số ${a} - ${b} = ${a-b}`)
    console.log(`Tích 2 số ${a} * ${b} = ${a*b}`)
    console.log(`Thương 2 số ${a} / ${b} = ${a/b}`)
}
math(a,b)