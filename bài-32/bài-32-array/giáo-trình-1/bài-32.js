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

//1. xuất mảng cơ bản
document.write(`Xuất mảng: ${arr.join(", ")}<br>`);

//2.pop, xoá phần tử cuối mảng và trả về phần tử đã xoá
document.write(`Xoá phần tử cuối mảng: ${arr.pop()}<br>`);
document.write(`Xuất mảng còn lại: ${arr.join(", ")}<br>`);

//3. push: thêm phần tử vào cuối mảng 
let m = parseInt(prompt("Nhập giá trị muốn thêm vào cuối mảng:"));
while (isNaN(m)) {
    m = parseInt(prompt("Giá trị KHÔNG hợp lệ. Vui lòng nhập lại giá trị cho phần tử thứ " + (i + 1) + ":"));
  }
document.write(`Thêm phần tử vào cuối mảng: ${arr.push(m)}<br>`);
document.write(`Xuất mảng mới: ${arr.join(", ")}<br>`);

//4. shift: xoá phần tử đầu mảng 
document.write(`Xoá phần tử đầu mảng: ${arr.shift()}<br>`);
document.write(`Xuất mảng còn lại: ${arr.join(", ")}<br>`);

//5. unshift: xoá phần tử vào đầu mảng 
let p = parseInt(prompt("Nhập giá trị muốn thêm vào đầu mảng:"));
while (isNaN(p)) {
    p = parseInt(prompt("Giá trị KHÔNG hợp lệ. Vui lòng nhập lại giá trị cho phần tử thứ " + (i + 1) + ":"));
  }
document.write(`Thêm phần tử vào cuối mảng: ${arr.unshift(p)}<br>`);
document.write(`Xuất mảng còn lại: ${arr.join(", ")}<br>`);

//6.splice: xoá 1 đoạn phần tử
document.write(`Xoá phần tử đầu mảng: ${arr.splice(1, 2)}<br>`);
document.write(`Xuất mảng còn lại: ${arr.join(", ")}<br>`);

//7.concat: hợp nhất 2 mảng:
let u = parseInt(prompt("Nhập số phần tử mảng thứ 2:"));
while (isNaN(u) || u <= 0) {
    u = parseInt(prompt("Giá trị KHÔNG hợp lệ. Vui lòng nhập lại số phần tử cho mảng thú 2"));
  }

// Khai báo mảng rỗng
let arr2 = [];

// Nhập từng phần tử và kiểm tra luôn
for (let i = 0; i < u; i++) {
  arr2[i] = parseInt(prompt("Nhập giá trị cho phần tử thứ " + (i + 1) + ":"));

  while (isNaN(arr[i])) {
    arr2[i] = parseInt(prompt("Giá trị KHÔNG hợp lệ. Vui lòng nhập lại giá trị cho phần tử thứ " + (i + 1) + ":"));
  }
}
document.write(`Hợp nhất 2 mảng: ${arr.concat(arr2)}<br>`);

//8. slice: cắt 1 số hoặc toàn bộ mảng. Nếu chỉ là cắt mảng và trả về phần tử mới thì nó như nhau