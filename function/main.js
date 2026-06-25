// Tugas Besar Pemrograman Web
// 1. MEMBUAT PERHITUNGAN MATEMATIKA
//     -LUAS LINGKARAN
//     -LUAS SEGITIGA
//     -LUAS PERSEGI PANJANG
//     -LUAS JAJAR GENJANG
// 2. MENGHITUNG TOTAL GAJI YANG DI DAPAT DALAM SATU BULAN
// DENGAN INPUT MINIMAL:
//     -NAMA KARYAWAN
//     -GAJI PERHARI
//     JUMLAH HARI MASUK KERJA


// LUAS LINGKARAN
// Cara 1
const phi = 22/7
let r = 7

function luasLingkaran (r) {
    const phi = 22/7
    l = phi * r * r
    return l
}

console.log('Luas Lingkaran dengan jari-jari 7cm adalah ' + luasLingkaran(r) + 'cm²')


// Cara 2
function LuasLingkaran(r) {
    const phi = 3.14
    let luas = phi * r * r
    return luas
}

let luasLingkaran2 = LuasLingkaran(10)
{
    if (luasLingkaran2 > 100) {
        console.log(`Luas nya ${luasLingkaran2}cm²  brey`)
    } else {
        console.log(`Luasnya Kurang Besar`)
    }
}
    

// LUAS SEGITIGA
// cara 1
let alas = 10
let tinggi = 20

let luasSegitiga = (alas * tinggi * 1/2)

console.log('Luas Segitiga adalah ' + luasSegitiga + 'cm²')

// cara 2
function luasSegitiga2 (a,t) {
    let luas = (a * t) /2;
    return luas;
}

let hasilLuas = luasSegitiga2(20,20);
    if (hasilLuas >= 100) {
        console.log(`Luas Segitiganya ${hasilLuas}cm² Breyy`)
    } else {
        console.log(`Segitiganya Kurang Besar`)
    }


// LUAS PERSEGI PANJANG
// cara 1
let panjangPP = [20, 25]
let LuasPP = [15, 18]

let luasPersegiPanjang = (panjangPP[1] * LuasPP[1])

console.log('Luas Persegi Panjang adalah ' + luasPersegiPanjang + 'cm²' )


// cara 2
function luasPersegiPanjang2 (panjangPP, luasPP) {
    let luas = panjangPP * luasPP;
    return luas; 
} 

let hasilLuasPP = luasPersegiPanjang2(20,15);
    if (hasilLuasPP >= 200) {
        console.log(`Luas Persegi Panjangnya ${hasilLuasPP}cm² Breyy`)
    } else {
        console.log(` Persegi Panjangnya Kurang Besar`)
    }


// LUAS JAJAR GENJANG
// Cara 1
let alasJG = 15
let tinggiJG =18

const luasJG = (alasJG * tinggiJG)
console.log('Luas Jajar Genjang Adalah' + ' ' + luasJG + 'cm²')

// Cara 2
let alasJG2 = 23
let tinggiJG2 = 14

function luasJajarGenjang2 (alasJG2, tinggiJG2) {
    let luas = alasJG2 * tinggiJG2;
    return luas;
}

let hasilLuasJG = luasJajarGenjang2(23,14);
    if (hasilLuasJG == 322) {
        console.log(`Luas Jajae genjangnya ${hasilLuasJG}cm² Cuy`)
    } else {
        console.log(`Jajar Genjang nya Kurang Luas`)
    }

// Menghitung Total Gaji Karyawan Dalam Satu Bulan
// DENGAN INPUT MINIMAL:
//     -NAMA KARYAWAN
//     -GAJI PERHARI
//     JUMLAH HARI MASUK KERJA

let namaKaryawan = 'Stefanus'
let gajiPerbulan = 50000000;
let Tunjangan = 2500000;
let pajakNegara = 1500000;

let formatter =new Intl.NumberFormat('id-ID');
let formatID = formatter.format(gajiPerbulan + Tunjangan - pajakNegara);

let totalGaji = (gajiPerbulan + Tunjangan - pajakNegara)

console.log('Total Gaji Karyawan Atas Nama ' + namaKaryawan + ' Dalam Satu Bulan Adalah Rp.' + formatID)