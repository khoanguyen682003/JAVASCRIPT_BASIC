let message = prompt('Nhập vào văn bản')
alert(`bạn đã nhập vào văn bản có ${message.length} kí tự`)
let num = prompt('Nhập vào số bất kì')
while (isNaN(num) || num < 1 || num > message.length) {
    num = prompt('Số đã nhập chưa hợp lệ, nhập lại');
}
alert(`kí tự thứ ${num} như bạn đã nhập chính là ${message[num]}`)
console.log('cắt chuỗi');
let cut = message.slice(1,3)
console.log(`chuỗi đã cắt: ${cut}`);
console.log('xoá khoảng trắng - trim');
let messagetwo = prompt('Nhập vào văn bản thứ 2')
console.log(`văn bản sau xử lý trim(): ${messagetwo.trim()}`);
console.log(`văn bản sau xử lý trimEnd(): ${messagetwo.trimEnd()}`);
console.log(`văn bản sau xử lý trimStart(): ${messagetwo.trimStart()}`);
console.log('hàm concat');
let str1 = 'Tôi'
let str2 = 'tên'
let str3 = 'Khoa'
let strConcat = str1.concat(' ',str2,' ',str3)
console.log(strConcat);
console.log(`Viết hoa toàn bộ chuỗi: ${strConcat.toUpperCase()}`);
console.log(`Viết thường toàn bộ chuỗi: ${strConcat.toLowerCase()}`);
console.log('thay thế văn bản');
let str4 = 'học, học nữa, học mãi'
console.log(str4.replace('học','ngủ'));
console.log(str4.replace(/học/g,'ngủ'));
console.log(str4.repeat(3));
console.log('IndexOf');
