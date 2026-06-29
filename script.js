let paragrafi = document.querySelectorAll("p");

let bottoneColore = document.getElementById("colorBtn");

let bottoneGrassetto = document.getElementById("boldBtn");

let bottoneMostra = document.getElementById("toggleBtn");

let visibili = true;

console.log(paragrafi);

console.log(bottoneColore);

console.log(bottoneGrassetto);

console.log(bottoneMostra);

bottoneColore.addEventListener("click", function() {

    for (let i = 0; i < paragrafi.length; i++) {
        
        let rosso = Math.floor(Math.random() * 256);
        let verde = Math.floor(Math.random() * 256);
        let blu = Math.floor(Math.random() * 256);

        paragrafi[i].style.color = `rgb(${rosso}, ${verde}, ${blu})`;
    }

});

bottoneGrassetto.addEventListener("click", function() {

    for (let i = 0; i < paragrafi.length; i++) {

        paragrafi[i].style.fontWeight = "bold";
    }

});

bottoneMostra.addEventListener("click", function() {

    for (let i = 0; i < paragrafi.length; i++) {

        if (visibili) {

                paragrafi[i].style.display = "none";

        } else {

                paragrafi[i].style.display = "block";

        }

    }

    visibili = !visibili;

});