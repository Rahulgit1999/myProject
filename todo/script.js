document.addEventListener("DOMContentLoaded", () => {
    const todoInput = document.getElementById("todo_input");
    const addTaskBtn = document.getElementById("add_task");
    const todoList = document.getElementById("todo_list");

    let tasks = JSON.parse(localStorage.getItem("task")) || [];

    // Show saved tasks
    tasks.forEach(task => renderTask(task));

    addTaskBtn.addEventListener("click", () => {
        let taskText = todoInput.value.trim();
        if (taskText === "") return;

        const newTask = {
            id: Date.now(),
            text: taskText,
            completed: false
        };

        tasks.push(newTask);
        saveTasks();
        renderTask(newTask); // ✅ Show immediately
        todoInput.value = "";
    });

    function saveTasks() {
        localStorage.setItem("task", JSON.stringify(tasks));
    }

    function renderTask(task) {
        const li = document.createElement("li");
        li.setAttribute("data-id", task.id);
        li.innerHTML = `
            <span>${task.text}</span>
            <button class ="delete-btn">delete</button>
        `;
        
        li.addEventListener("click", (e) => {
    // Uncomment if you want to avoid toggling when a button inside li is clicked
    if (e.target.tagName === "BUTTON") return;

    task.completed = !task.completed; // fixed here
    li.classList.toggle("completed");
    saveTasks();
});

li.querySelector(".delete-btn").addEventListener("click",(e)=>{
    e.stopPropagation();
    tasks=tasks.filter((t=>t.id===task.id));
    li.remove();
    saveTasks();
})

todoList.appendChild(li);
    }
});
