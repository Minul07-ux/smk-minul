alert("Halo! Selamat datang di website SMK Negeri 2 Yogyakarta");

const popup = document.getElementById("popup");
const popupTitle = document.getElementById("popup-title");
const popupText = document.getElementById("popup-text");
const closeBtn = document.getElementById("close");

const jurusan = document.querySelectorAll(".j");
const ekskul = document.querySelectorAll(".ekskul");

const form = document.getElementById("formBukutamu");


jurusan.forEach(item => {

    item.addEventListener("click", () => {

        popup.style.display = "block";

        popupTitle.innerText = item.innerText;

        popupText.innerText = item.dataset.info;


    });

});



ekskul.forEach(item => {

    item.addEventListener("click", () => {

        popup.style.display = "block";

        popupTitle.innerText = item.innerText;

        popupText.innerText = item.dataset.info;

    });

});



form.addEventListener("submit", function(event){

    event.preventDefault();

    const nama = document.getElementById("nama").value.trim();

    const kelas = document.getElementById("kelas").value.trim();

    const pesan = document.getElementById("pesan").value.trim();

    if(nama === "" || kelas === "" || pesan === ""){

        popup.style.display = "block";

        popupTitle.innerText = "Peringatan";

        popupText.innerText =
        "Semua data buku tamu wajib diisi!";

        popupImage.style.display = "none";

        return;

    }

    popup.style.display = "block";

    popupTitle.innerText = "Terima Kasih";

    popupText.innerText =
    "Terima kasih telah mengisi buku tamu SMK Negeri 2 Yogyakarta.";

    

    

    document.getElementById("nama").value = "";

    document.getElementById("kelas").value = "";

    document.getElementById("pesan").value = "";

});



closeBtn.onclick = function(){

    popup.style.display = "none";

}



window.onclick = function(event){

    if(event.target == popup){

        popup.style.display = "none";

    }

}