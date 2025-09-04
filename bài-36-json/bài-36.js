// tạo json và chuyển sang thể hiện dạng dữ liệu object
var json = '{ "name": "Khoa", "age": 22 }'
console.log(JSON.parse(json))

//tạo object và chuyển sang thể hiện dạng json
console.log(JSON.stringify({
    name: "Khoa", 
    age: 22 
}))