const input=document.querySelector("#in")
const add=document.querySelector("#add")
const tasks=document.querySelector("#tasks")

function addTask() {
    const s = input.value;
    if (s === "") return;

    const d = document.createElement("li");
    d.textContent = s;

    d.addEventListener("click", () => {
        d.classList.toggle("completed");
    });

    d.addEventListener("contextmenu", (e) => {
        e.preventDefault();
        d.remove();
    });

    tasks.appendChild(d);
    input.value = "";
}

// Add task on button click
add.addEventListener("click", addTask);

// Add task on pressing "Enter"
input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addTask();
    }
});


