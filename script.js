const characters = "0123456789ABCDEF";

function generateColor() {
    let color = "#" ;
    for (let i = 0 ; i < 6; i++) {
        const randomindex = Math.floor(Math.random() * characters.length) ;
        color += characters[randomindex] ;
    }
    return color ;
}

function setcolor() {
    for (let i = 1; i <= 5; i++) {
        let color = generateColor() ;

        let box = document.getElementById("box" + i) ;
        box.style.backgroundColor = color ;
        box.textContent = color ;
    }
}

