let n = 0
while (n<1000000) {
    n++
    if (n==5)
        break;
    console.log(n);
    
}
console.log('===========in dãy số chẵn===========');
let m = 0
while (m<10) {
    if (m % 2 != 0) {
        m++
        continue
        
    }
    
    console.log(m);
    m++
}

// các bài tập vận dụng