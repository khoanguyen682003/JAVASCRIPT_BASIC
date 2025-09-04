//Boolean(giá trị)
// 8 giá trị falsy khi chuyển đổi sang bool sẽ là false
// false, 0, -0, 0n, "", null, undifined, NaN

// ví dụ khi tên biến đã được gán giá trị hay undefined
let salary
console.log(salary)
if (salary) 
    console.log('Defined !')
else 
    console.log('Undefined !')
// kết quả: Undefined - giá trị chưa được định nghĩa