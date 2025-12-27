var a = prompt("halo nama lengkap kamu siapa?");
var b = prompt("macaci, tanggal lahirnya berapa emang (format = dd-mm-yyyy)");

if (a && a.toLowerCase() === "muhammad faishal hanif".toLowerCase() 
    && b === "28-12-2003") {
    window.location.href = "start.html";
} else {
    alert("yah bego salah, coba lagi deh");
    window.location.href = "index.html";
}