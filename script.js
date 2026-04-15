let input = document.getElementById("input");
let list = document.getElementById("list");

function addTask() {
    if (input.value.trim() === "") return;

    let li = document.createElement("li");
    li.innerText = input.value;

    li.onclick = function () {
        li.remove();
    };

    list.appendChild(li);

    input.value = "";
}

// 👉 ENTER Funktion hinzufügen
input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});