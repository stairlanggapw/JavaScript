var jenis_var = "variable global"

function deteksiVar() {
    var jenis_var = "variable lokal";
    var jenis_var_lokal = "Jubile Enterpirce";
    var jenis_taktahu = "tidak tahu scope-nya";
    console.log(jenis_var);
    console.log(jenis_var_lokal);
}

deteksiVar () ;
console.log (jenis_var);
console.log (jenis_var_taktahu);
// console.log (jenis_var_lokal);