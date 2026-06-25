// operator string
var nama_depan = "Joni";
var nama_belakang = "Gudel"
var nama_lengkap = nama_depan + nama_belakang;
console.log(nama_lengkap)

// string array
var nama = "stefanus";
console.log(nama[0]);
console.log(nama[1]);
console.log(nama[2]);
console.log(nama[3]);
console.log(nama[4]);
console.log(nama[5]);

// string length
var nama1 = "stefanus";
console.log(nama1.length)

// string charAt
var nama2 = "Stefanus";
console.log(`Jadi huruf ke 4 adalah ${nama.charAt(3)}`)

// String charcodeat
// untuk mengambil nilai unicode pada teks
var nama3 = "stefanus";
console.log(nama.charCodeAt(3))

// string concat
// penggabungan atau penyambungan
var nama4 = "Stefanus";
console.log(nama.concat (" Airlangga"))

// String Index
// posisi karakter
var nama5 = "Stefanus Airlangga Putra Widyantoro"
console.log(nama5.indexOf("g"))
console.log(nama5.indexOf("kedua"))
console.log(nama5.indexOf("Stefanus"))

// string local compare
var nama6 = "stefanus";
console.log(nama6.localeCompare("stefanus"))

// string match
var kalimat = "50 dan 20";
var hasil = kalimat.match(/\d+/g);
console.log(hasil)

// string replace
var kalimat1 = "Nama saya Stevaanus Airlangga";
var hasil_1 = kalimat1.replace(/Stevaanus/g, "Stefanus");
console.log(hasil_1)

