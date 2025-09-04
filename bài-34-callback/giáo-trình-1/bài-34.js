document.write('------------------------------ Demo ở dưới -----------------------<br>')

//callback cơ bản
function demo(params) {
    if (typeof demo === 'function') {
        document.write(`${params}<br>`)
    }
}
demo('Callback demo')
demo(123)

//tạo mảng và thao tác bằng callback
// Nhập số phần tử của mảng (phải là số nguyên dương > 0)
let n = parseInt(prompt("Nhập số phần tử của mảng (là số nguyên dương > 0):"));

// Kiểm tra n hợp lệ, nếu sai thì yêu cầu nhập lại
while (isNaN(n) || n <= 0) {
  n = parseInt(prompt("Số phần tử KHÔNG hợp lệ. Vui lòng nhập lại (là số nguyên dương > 0):"));
}

// Khai báo mảng rỗng
let arr = [];

// Nhập từng phần tử và kiểm tra luôn
for (let i = 0; i < n; i++) {
  arr[i] = parseInt(prompt("Nhập giá trị cho phần tử thứ " + (i + 1) + ":"));

  while (isNaN(arr[i])) {
    arr[i] = parseInt(prompt("Giá trị KHÔNG hợp lệ. Vui lòng nhập lại giá trị cho phần tử thứ " + (i + 1) + ":"));
  }
}

//hàm map()
var array = arr.map(function(element) {
    return `${element}`
})
document.write(arr.join(", "));
document.write(`<br>`)

// hàm for
for (var index in arr) {
  document.write(`${arr[index]} `)
  
}
document.write(`<br>`)

//forEach
arr.forEach(function(arr,index,array) {
  document.write(`${arr} `)
});

