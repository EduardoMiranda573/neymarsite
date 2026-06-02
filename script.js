let curtir = 0
function darlike(){
    curtir++
    document.getElementById("contador").innerText = curtir;

}
function tirarlike() {
    if (curtir > 0) {
    curtir--
    document.getElementById("contador").innerText = curtir;
    }
}