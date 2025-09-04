let i =7;
// kiểm tra i > 0 và i < 10 hay khoogn
console.log(i > 0 && i < 10) // false
// kiểm tra i > 0 hoặc i < 10
console.log(i > 10 || i < 10) // true
// phủ định của mệnh đề
console.log(!(i > 10 || i < 10)) // true
// bài tập vận dụng
// nhập bán kính r tính chu vi diện tích hình tròn
let r = Number(prompt('nhập bán kính r: '))
if (isNaN(r)) {
    console.log('Giá trị nhập vào không hợp lệ!');
} else {
    let Pi = Math.PI;
    let chuviHT = r * 2 * Pi;
    let dientichHT = r * r * Pi;
    console.log('Chu vi hình tròn:', chuviHT);
    console.log('Diện tích hình tròn:', dientichHT);
}
// tính chu vi và diện tích hình chữ nhật
let cd=Number(prompt('nhập chiều dài: '))
let cr=Number(prompt('nhập chiều rộng'))
if(isNaN(cd,cr)) {
    console,log('Giá trị nhập vào không hợp lệ!')
} else {
    let chuviHCN=(cd+cr)*2;
    let dientichHCN=cd*cr;
    console.log(`chu vi hình chữ nhật = ${chuviHCN}`)
    console.log(`diện tích hình chữu nhật = ${dientichHCN}`)

}
