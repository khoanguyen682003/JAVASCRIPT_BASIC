// document.write('-----------promise cơ bản đầu tiên----------------<br>')
// var promise = new Promise(
//     //executor
//     function(resolved, rejected) {
//         // logic
//         // thành công: resolve
//         // thất bại: reject
//         resolved([
//             {
//                 id:1,
//                 name:'khoa'
//             }
            
//         ])
//     }
// )

// promise
//     .then(function(infor) {
//         console.log(infor);
        
//     })
//     .catch(function() {
//         document.write('Failure<br>');
        
//     })
//     .finally(function() {
//         document.write('Done<br>');
        
//     })

// //promise chain
// var promise = new Promise(
//     function(resolved, rejected) {
//         resolved()
//     }
// )

// promise
//     .then(function() {
//         return 1;
//     })
//     .then(function(data) {
//         console.log(data);
//         return 2;
//     })
//     .then(function(data) {
//         console.log(data);
//         return 3;
//     })
//     .then(function(data) {
//         console.log(data);
//     })
//     .catch(function() {
//         document.write('Failure<br>');
//     })
//     .finally(function() {
//         document.write('Done')
//     })

//đồng hồ giây
function sleep(sec) {
    return new Promise(function (resolved) {
        setTimeout(resolved, sec)
    })
}

sleep(1000)
    .then(function() {
        console.log(1);
        return sleep(1000).then(() => 2);
    })
    .then(function(data) {
        console.log(data);
        return sleep(1000).then(() => 3);
    })
    .then(function(data) {
        console.log(data);
        return sleep(1000).then(() => 4);
    })
    .catch(function() {
        console.log('failure');
    })
    .finally(function() {
        console.log('done');
    })
