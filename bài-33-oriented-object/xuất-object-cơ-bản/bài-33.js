let student = {
    fullname: 'nguyễn thị a',
    birthdate: '2003-08-06',
    address: {
        ward: 'Đồng Nai',
        district: 'Trấn Biên',
    },
    score: [10, 10, 10],
    getAge: function () {
    // Tạo đối tượng Date đại diện cho ngày hiện tại (hôm nay)
    let today = new Date();
    // Tạo đối tượng Date từ chuỗi ngày sinh (this.birthdate)
    let birthDate = new Date(this.birthdate);
    // Tính tuổi sơ bộ bằng cách lấy năm hiện tại trừ năm sinh
    let age = today.getFullYear() - birthDate.getFullYear();
    // Tính chênh lệch giữa tháng hiện tại và tháng sinh
    let m = today.getMonth() - birthDate.getMonth();
    // Nếu chưa tới tháng sinh hoặc đúng tháng sinh nhưng chưa tới ngày sinh
    // thì giảm 1 tuổi vì chưa đến sinh nhật năm nay
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    // Trả về tuổi đã tính
    return age;
    },


    avgscore: function () {
        let sumscore = this.score.reduce((a, b) => a + b, 0);
        return sumscore / this.score.length;
    },
};
document.getElementById("demo").innerHTML = JSON.stringify(student, null, 2);
