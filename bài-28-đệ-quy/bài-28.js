console.log('Tính giai thừa bằng đệ quy');
function giaithua(n) {
    if (n==0|n==1) {
        return 1
    }
    else {
        return n * giaithua(n-1)
    }
}
let ketqua = giaithua(5)
console.log(ketqua)