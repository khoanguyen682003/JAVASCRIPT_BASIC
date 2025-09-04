// xuất thông báo cho người dùng nhập vào số A
let numberA = prompt('mời bạn nhập vào số A')
// kiểm tra kiểu dữ liệu biến numberA:
console.log(typeof numberA)
// đặt dữ liệu numberB
let numberB = 5
// kiểm tra kiểu dữ liệu biến numberB:
console.log(typeof numberB)
// cộng A với B:
let kq = numberA+numberB
console.log(`kết quả A + B = ${kq}`)
// kết quả: 85 -> kết quả sai, vì JS hiểu là cộng chuỗi
// chuyển sang các phép tính khác
console.log(`kết quả A - B = %s`, numberA-numberB)
console.log(`kết quả A * B = %s`, numberA*numberB)
console.log(`kết quả A / B = %s`, numberA/numberB)
console.log(`kết quả A % B = %s`, numberA%numberB)
 

// -> ép kiểu dữ liệu
let numberC = parseInt(prompt('mời bạn nhập số C: '))
console.log(numberC)
console.log(typeof numberC)
// hoặc có thể dùng hàm NUMBER() để tự xác dịnh parseInt hoặc parseFloat
let numberD = parseFloat(prompt('mời bạn nhập số C: '))
console.log(numberD)
console.log(typeof numberD)
// cộng C với D:
let kq2 = numberC+numberD
console.log(`kết quả C + D = ${kq2}`)
// kết quả: 85 -> kết quả sai, vì JS hiểu là cộng chuỗi
// chuyển sang các phép tính khác
console.log(`kết quả C - D = %s`, numberC-numberD)
console.log(`kết quả C * D = %s`, numberC*numberD)
console.log(`kết quả C / D = %s`, numberC/numberD)
console.log(`kết quả C % D = %s`, numberC%numberD)
