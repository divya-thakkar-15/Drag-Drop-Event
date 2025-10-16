let leftBox = document.getElementById("left");
let rightBox = document.getElementById("right");
let listBox = document.getElementsByClassName("list");
let selectBox = null;

for (let list of listBox) {
    list.addEventListener("dragstart", (e) => {
        selectBox = e.target;
    })

}
rightBox.addEventListener("dragover", (e) => {
    e.preventDefault();
})
leftBox.addEventListener("dragover", (e) => {
    e.preventDefault();
})
rightBox.addEventListener('drop', (e) => {
    rightBox.appendChild(selectBox);
    selectBox = null;
});


leftBox.addEventListener('drop', (e) => {
    leftBox.appendChild(selectBox);
    selectBox = null;
});

