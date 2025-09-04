var postApi = 'https://api.openweathermap.org/data/2.5/forecast?q=Ho%20Chi%20Minh,VN&appid=f5208fb2ab5130db04e7fb599b3fe872&units=metric&lang=vi'

fetch(postApi)
    .then(function(response) {
        return response.json()
    })
    .then(function(post) {
        console.log(post);
        
    })
    .catch(function() {
        console.log('không thành công');
    })
    .finally(function() {
        console.log('done');
        
    })