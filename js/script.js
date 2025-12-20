console.log("Hello World!");

welcomeMessage();

function welcomeMessage() {
    const userInput = prompt("Enter your name:");
    const welcomeDOM = document.getElementById("welcome-speech");

    if (userInput === null || userInput.trim() === "") {
        welcomeDOM.innerHTML = "Hi Guest, Welcome To Website";
    } else {
        welcomeDOM.innerHTML = "Hi " + userInput + ", Welcome To Website";
    }
}

// Validasi
function updateTime() {
    document.getElementById("time").innerText = new Date().toString();
}
setInterval(updateTime, 1000);
updateTime();

const form = document.getElementById("messageForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const nama = document.getElementById("nama").value;
    const tanggal = document.getElementById("tanggal").value;
    const pesan = document.getElementById("pesan").value;
    const jk = document.querySelector('input[name="jk"]:checked').value;

    if (nama === "" || tanggal === "" || pesan === "") {
        alert("Semua field wajib diisi!");
        return;
    }

    document.getElementById("outNama").innerText = nama;
    document.getElementById("outTanggal").innerText = tanggal;
    document.getElementById("outJK").innerText = jk;
    document.getElementById("outPesan").innerText = pesan;
});

