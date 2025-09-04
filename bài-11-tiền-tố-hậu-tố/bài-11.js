let a = 99
let b =10
let c = 77
let d = 88
a++
console.log(a)
b--
console.log(b)
++c
console.log(c)
--d
console.log(d)
// như vậy với phép tính đơn lẻ thì viết ++ hay -- trước hay sau biến đều có kết quả giống nhau
// trường hợp biểu thức phức tạp thì tuân theo quy tắc sau:
// 1) quy tắc viết dấu ++, --
//  a++, a-- => postfix
//  ++a, --a => prefix
//2) ưu tiên tính toán
//  step 1: prefix
//  step 2: các phép toán còn lại
//  step 3: gán giá trị cho biến ở bên trái dấu bẳng
//  step 4: tính postfix
// áp dụng
let x=1
let y=2
let z = x++ - ++y + 1
console.log(x)
console.log(y)
console.log(z)