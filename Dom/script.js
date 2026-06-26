const body = document.body
const btn1 = document.getElementById('btn1')
const btn2 = document.getElementById('btn2')

const defaultText1 = 'Tombol 1'
btn1.textContent = defaultText1

const defaultText2 = 'Tombol 2'
btn2.textContent = defaultText2

const defaultBackground = 'aqua'
body.style.backgroundColor = defaultBackground

let isChanged = false 

btn1.addEventListener('click', clickButton1)

function clickButton1() {
    if (isChanged) {
        body.style.backgroundColor = defaultBackground
    } else {
        body.style.backgroundColor = 'tomato'
    }
    isChanged = !isChanged
} 

const text = document.createElement('p')
text.textContent = 'DOM Document Object Manipulation'

btn2.addEventListener('mouseover', ubahText)
btn2.addEventListener('mouseout', oriText)
btn2.addEventListener("click", () => {
    const name = prompt("Siapa namamu?");
    if (name === null || name === "") {
        alert("ga ada namanya");
    } else {
        alert(`Haii, ${name}!`);
    }
});

function ubahText() {
    body.append(text)
}

function oriText() {
    text.remove()
}
