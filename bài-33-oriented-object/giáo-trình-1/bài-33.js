// tạo object
var myInfo = {
    name: 'khoa',
    age: 23,
    address: 'Đồng Nai',
    getName: function () {
        return this.name
    }
}
// thê thuộc tính vào object
myInfo.email = 'khoanguyen'

// xuất hết dữ liệu ra vản bản có id #demo
document.getElementById("demo").innerHTML = JSON.stringify(myInfo, null, 2);

// tạo 1 biến để trích dữ liệu 'address' trong object
var myKey = 'address'
document.getElementById("myKey").innerHTML = myInfo[myKey];

// xoá 1 thuộc tính trong object
delete myInfo.email 
document.getElementById("demo2").innerHTML = JSON.stringify(myInfo, null, 2);

// gọi và thực thi hàm ( vừa build trong object)
document.getElementById("getName").innerHTML = myInfo.getName()
// tạo Object Constructor - bản thiết kế "ngôi nhà" - hàm
function User(firstName, lastName, avatar) {
    this.firstName = firstName
    this.lastName = lastName
    this.avatar = avatar
    this.getName = function () {
        return `${this.firstName} ${this.lastName}`
    }
}
// các thuật tóan thực thi
var author = new User('Anh','Khoa','Avatar');
document.getElementById("author").innerHTML = JSON.stringify(author, null, 2)
author.comment = 'đi học vui quá'
document.getElementById("author2").innerHTML = JSON.stringify(author, null, 2)
document.getElementById("author3").innerHTML = author.getName()

