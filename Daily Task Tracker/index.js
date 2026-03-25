// Welcome message on page load
window.onload = function () {
    alert("Welcome to your Daily Task Tracker!");
};

// Change heading text
function changeHeading() {
    document.getElementById("mainHeading").innerText = "Keep Going, You're Doing Great!";
}

// Show motivational message
function showMotivation() {
    document.getElementById("motivationText").innerText =
        "Success comes from consistency. Keep pushing!";
}

// Confirm task completion
function confirmTasks() {
    let completed = confirm("Have you completed all your tasks?");

    if (completed) {
        alert("Awesome! You're productive today! 🎉");
    } else {
        alert("Don't give up! You can still finish strong 💪");
    }
}

// Bonus: Display user's name
function displayName() {
    let name = document.getElementById("username").value;
    document.getElementById("greeting").innerText = "Hello, " + name + "!";
}

// Bonus: Add new task
function addTask() {
    let task = document.getElementById("newTask").value;

    if (task !== "") {
        let li = document.createElement("li");
        li.innerText = task;
        document.getElementById("taskList").appendChild(li);
        document.getElementById("newTask").value = "";
    } else {
        alert("Please enter a task!");
    }
}