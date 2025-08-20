let scrollRevealOption = {
    distance: "15px",
    duration: 400,
};
ScrollReveal().reveal(".conta", {
    ...scrollRevealOption,
    origin: "top",
});
ScrollReveal().reveal(".conta", {
     ...scrollRevealOption,
     delay: 400,
});
function generateName(){
let gender = 'neutral'
let nameTEXT = document.querySelector("#nameTEXT")
let url = 'https://api.api-ninjas.com/v1/babynames?gender=' + gender
fetch(url,{
headers: {
'X-Api-Key': 'FxIIfne1F11VDaFrvODTcg==t7fkU4TSrkUw5VVA'
}
})
.then(response => response.json())
.then(data => {
let rando = data[Math.floor(Math.random() * data.length)];
console.log(rando);
nameTEXT.innerHTML = rando;
});
}





