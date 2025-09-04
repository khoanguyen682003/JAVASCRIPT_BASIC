console.log('Global scope');
let a = 1;
console.log('Truy xuất thử đến biến a');
console.log(`a = ${a}`);
function test() {
    console.log('Function Scope. Biến chỉ có thể truy xuất từ bên trong hàm');
    let b = 2
    console.log(`b = ${b}`);
    console.log("vào Block Scope");
    if (b % 2 === 0) 
        console.log('b là số chẵn');
    else 
        console.log('b là số lẻ');
        
        
    
}
test()
console.log('Lưu ý, ra ngoài đây mà truy xuất biến b là lỗi "b is not defined" ( b bên trong hàm không thể truy xuất ra ngoài - xem như chưa khai báo )');


