// 1. random trong khoarg 0->1
let ran=Math.random()
console.log(ran)
// 2. random số lớn hơn 1
let ran2=Math.random()*10
console.log(ran2)
// 3. random số nguyên ( bằng cách ép kiểu, làm tròn)
let ran3=parseInt(Math.random()*10)
console.log(ran3)
// random từ 0 đến N thì parseInt(Math.random()*(N+1))