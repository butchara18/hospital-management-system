setInterval(function(){

    var date = new Date();

    document.getElementById("clock").innerHTML =
        date.toLocaleString();

}, 1000);