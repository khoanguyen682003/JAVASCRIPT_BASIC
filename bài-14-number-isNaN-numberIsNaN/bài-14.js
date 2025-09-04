// Number(): ép kiểu dữ liệu sang số
let str="123"
console.log(str)
console.log(typeof Number(str))
// Cách trả kết quả dữ liệu là NaN
// // cách 1:
// let strnum="123q"
// console.log(strnum)
// console.log( Number(strnum))
// cách 2:
let strnum = "123q"
console.log(strnum)
let num = Number(strnum)
console.log(isNaN(num) ? "NaN" : num)
//=======isNaN: is not a number==========
console.log(isNaN(str)) // 123 đã ép kiểu num trước đó
// dữ liệu "123" nhưng ko phải của biến str
console.log(isNaN('123')) // vẫn tự chuyển đổi sang số
// true, false có phải isNaN ?
console.log(isNaN(true))
console.log(isNaN(false)) // nó được ép sang dữ liệu 1-> false

// null có phải isNaN ?
console.log(isNaN(null)) // nó lại được ép sang dữ liệu 0 :))
 // dữ liệu ngoặc kép ""
console.log(isNaN("")) 
console.log(isNaN(" ")) // false hết, nó cũng được ép dữ liệu 0 :))))
//========Number.isNaN=================
console.log(Number.isNaN(NaN)) // true, NaN là NaN
console.log(Number.isNaN('pony'/'foo')) // true, 2 string thì ko tính toán được, và string là NaN
console.log(Number.isNaN(0/0)) // true, vì hai số 0 không chia được cho nhau
console.log(Number.isNaN(Number.NaN)) // true
console.log(Number.isNaN({})) // false, đây được tính là dữ liệu số