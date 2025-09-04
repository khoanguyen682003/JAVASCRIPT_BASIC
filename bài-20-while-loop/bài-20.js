let i = 1
while(i <= 5) {
    console.log(i)
    i++
}


// nhập và xuất số n, điều kiện số từ 1 đến 1000
let n=Number(prompt('nhập 1 số nguyên n từ 0 -> 1000'))
while(isNaN(n)||n<1||n>1000||n%1!==0) 
    n=Number(prompt('số đã nhập chưa hợp lệ, vui lòng nhập lại'))
console.log(`Số n = ${n}`)