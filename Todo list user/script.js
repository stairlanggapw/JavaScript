const form = document.getElementById("form");
const btn = document.getElementById("btn");

btn.addEventListener("click", function () {
    const name = document.getElementById("name").value;
    const nik = document.getElementById("nik").value;
    const phone = document.getElementById("phone").value;
    const residence = document.getElementById("residence").value;
    const gender = document.getElementById("gender").value;

    const user = {
        name,
        nik,
        phone,
        residence,
        gender
    };

    console.log(user);
    alert('berhasil mengirim')

    form.reset();
});