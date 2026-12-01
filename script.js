
// 1. Select HTML elements
const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
// Completion Celebration
const celebrationMessage = document.getElementById("celebration-message");
// Task Notes
const todoNotes = document.getElementById("todo-notes");
const editTaskNotes = document.getElementById("edit-task-notes");
// Upcoming Tasks Element
const upcomingList = document.getElementById("upcoming-list");
const emptyMessage = document.getElementById("empty-message");
const taskCount = document.getElementById("task-count");
// Progress Bar Elements
const progressPercentage = document.getElementById("progress-percentage");
const progressFill = document.getElementById("progress-fill");
const progressText = document.getElementById("progress-text");
const progressBar = document.getElementById("progress-bar");
// Task Summary Card Elements
const totalTasksElement = document.getElementById("total-tasks");
const completedTasksElement = document.getElementById("completed-tasks");
const pendingTasksElement = document.getElementById("pending-tasks");
const overdueTasksElement = document.getElementById("overdue-tasks");
const filterButtons = document.querySelector(".filter-buttons");
const clearCompletedButton = document.getElementById("clear-completed");
const priorityInput = document.getElementById("todo-priority");
const categoryInput = document.getElementById("todo-category");
const deleteModal = document.getElementById("delete-modal");
// Edit modal elements
const editModal = document.getElementById("edit-modal");
const editTaskInput = document.getElementById("edit-task-input");
const editTaskPriority = document.getElementById("edit-task-priority");
const editTaskCategory = document.getElementById("edit-task-category");
const editTaskDate = document.getElementById("edit-task-date");
const cancelEditButton = document.getElementById("cancel-edit");
const saveEditButton = document.getElementById("save-edit");

// Task currently being edited
let taskToEdit = null;
const cancelDeleteButton = document.getElementById("cancel-delete");
const confirmDeleteButton = document.getElementById("confirm-delete");
const modalDescription = document.getElementById("modal-description");
// Calendar elements
const dateInput = document.getElementById("todo-date");
const calendarPopup = document.getElementById("calendar-popup");
const calendarToggle = document.getElementById("calendar-toggle");
const calendarDays = document.getElementById("calendar-days");
const calendarMonthYear = document.getElementById("calendar-month-year");
const prevMonthButton = document.getElementById("prev-month");
const nextMonthButton = document.getElementById("next-month");
const todayButton = document.getElementById("calendar-today");
const clearDateButton = document.getElementById("clear-date");

// Calendar state
let calendarDate = new Date();
let selectedDate = "";
// Daily Motivational Quotes
const dailyQuoteElement = document.getElementById("daily-quote");
const quoteAuthorElement = document.getElementById("quote-author");

const dailyQuotes = [
    {
        text: "Small steps today can lead to meaningful progress tomorrow.",
        author: "A Daily Reminder"
    },
    {
        text: "Believe in your ability to learn something new every day.",
        author: "A Daily Reminder"
    },
    {
        text: "Every task you complete is a step towards your goals.",
        author: "A Daily Reminder"
    },
    {
        text: "Progress matters more than perfection.",
        author: "A Daily Reminder"
    },
    {
        text: "Stay consistent, stay curious, and keep growing.",
        author: "A Daily Reminder"
    },
    {
        text: "Your future is built through the choices you make today.",
        author: "A Daily Reminder"
    },
    {
        text: "One focused step is better than a hundred postponed plans.",
        author: "A Daily Reminder"
    }
];

function displayDailyQuote() {
    const today = new Date();
    const dayNumber = Math.floor(
        new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime()
        / 86400000
    );

    const quote = dailyQuotes[dayNumber % dailyQuotes.length];

    dailyQuoteElement.textContent = `"${quote.text}"`;
    quoteAuthorElement.textContent = `— ${quote.author}`;
}
let taskToDelete = null;

// 2. Application state
let tasks = [];
let currentFilter = "all";
// Display calendar
function renderCalendar() {

    const year = calendarDate.getFullYear();
    const month = calendarDate.getMonth();

    calendarMonthYear.textContent =
        calendarDate.toLocaleDateString("en-US", {
            month: "long",
            year: "numeric"
        });

    calendarDays.innerHTML = "";

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const today = new Date();

    // Empty spaces before the first day
    for (let i = 0; i < firstDay; i++) {
        const emptyDay = document.createElement("span");
        emptyDay.className = "calendar-empty";
        calendarDays.appendChild(emptyDay);
    }

    // Create calendar dates
    for (let day = 1; day <= daysInMonth; day++) {

        const date = new Date(year, month, day);

        const dateString =
            `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

        const button = document.createElement("button");

        button.type = "button";
        button.className = "calendar-day";
        button.textContent = day;
        button.dataset.date = dateString;

        // Highlight today's date
        if (
            date.getDate() === today.getDate() &&
            date.getMonth() === today.getMonth() &&
            date.getFullYear() === today.getFullYear()
        ) {
            button.classList.add("today");
        }

        // Highlight selected date
        if (dateString === selectedDate) {
            button.classList.add("selected");
        }

        calendarDays.appendChild(button);
    }
}

// Format selected date
function formatCalendarDate(dateString) {

    const [year, month, day] = dateString.split("-").map(Number);

    return new Date(year, month - 1, day).toLocaleDateString(
        "en-US",
        {
            day: "numeric",
            month: "short",
            year: "numeric"
        }
    );
}

// Open and close calendar
calendarToggle.addEventListener("click", function() {

    calendarPopup.hidden = !calendarPopup.hidden;

    if (!calendarPopup.hidden) {
        renderCalendar();
    }
});

// Previous month
prevMonthButton.addEventListener("click", function() {

    calendarDate.setMonth(calendarDate.getMonth() - 1);

    renderCalendar();
});

// Next month
nextMonthButton.addEventListener("click", function() {

    calendarDate.setMonth(calendarDate.getMonth() + 1);

    renderCalendar();
});

// Select a date
calendarDays.addEventListener("click", function(event) {

    const button = event.target.closest(".calendar-day");

    if (!button) return;

    selectedDate = button.dataset.date;

    dateInput.value = formatCalendarDate(selectedDate);

    calendarPopup.hidden = true;

    renderCalendar();
});

// Select today's date
todayButton.addEventListener("click", function() {

    const today = new Date();

    selectedDate =
        `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

    calendarDate = new Date(today.getFullYear(), today.getMonth(), 1);

    dateInput.value = formatCalendarDate(selectedDate);

    calendarPopup.hidden = true;

    renderCalendar();
});
// Clear selected date
clearDateButton.addEventListener("click", function() {
    selectedDate = "";
    dateInput.value = "";
    calendarPopup.hidden = true;
    renderCalendar();
});
// 3. Load tasks from Local Storage
function loadTasks() {
    try {
        const savedTasks = localStorage.getItem("myTasks");

        if (savedTasks) {
            const parsedTasks = JSON.parse(savedTasks);

            if (Array.isArray(parsedTasks)) {
                tasks = parsedTasks
                    .filter(task =>
                        task &&
                        (typeof task.id === "string" ||
                         typeof task.id === "number") &&
                        typeof task.text === "string" &&
                        typeof task.completed === "boolean"
                    )
                    .map(task => ({
                        ...task,
                        id: String(task.id),
                        priority: task.priority || "medium",
                        category: task.category || "other"
                    }));
            }
        }
    } catch (error) {
        console.error("Error loading tasks:", error);
        tasks = [];
    }
}

// 4. Save tasks to Local Storage
function saveTasks() {
    try {
        localStorage.setItem("myTasks", JSON.stringify(tasks));
    } catch (error) {
        console.error("Error saving tasks:", error);
        alert("Unable to save tasks in your browser.");
    }
}


// Update Task Summary Cards
function updateTaskSummary() {

    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(
        task => task.completed
    ).length;

    const pendingTasks = tasks.filter(
        task => !task.completed
    ).length;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const overdueTasks = tasks.filter(task => {

        if (!task.dueDate || task.completed) {
            return false;
        }

        const dueDate = new Date(task.dueDate + "T00:00:00");

        return dueDate < today;

    }).length;

    totalTasksElement.textContent = totalTasks;
    completedTasksElement.textContent = completedTasks;
    pendingTasksElement.textContent = pendingTasks;
    overdueTasksElement.textContent = overdueTasks;
}


// Update Task Completion Progress
function updateProgress() {

    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(
        task => task.completed
    ).length;

    const percentage = totalTasks === 0
        ? 0
        : Math.round((completedTasks / totalTasks) * 100);

    progressPercentage.textContent = `${percentage}%`;

    progressFill.style.width = `${percentage}%`;

    progressText.textContent =
        `${completedTasks} of ${totalTasks} tasks completed`;

    progressBar.setAttribute("aria-valuenow", percentage);
}

// Update Completion Celebration
function updateCelebration() {
    const allCompleted =
        tasks.length > 0 && tasks.every(task => task.completed);

    const alreadyCelebrated =
        sessionStorage.getItem("todoCelebrationShown") === "true";

    if (allCompleted && !alreadyCelebrated) {
        celebrationMessage.hidden = false;
        sessionStorage.setItem("todoCelebrationShown", "true");
    } else {
        celebrationMessage.hidden = true;
    }

    if (!allCompleted) {
        sessionStorage.removeItem("todoCelebrationShown");
    }
}

// Update Upcoming Tasks
function updateUpcomingTasks() {

    upcomingList.innerHTML = "";

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    const nextSevenDays = new Date(today);
    nextSevenDays.setDate(today.getDate() + 7);

    // Find incomplete tasks due within the next 7 days
    const upcomingTasks = tasks
        .filter(task => {
            if (!task.dueDate || task.completed) {
                return false;
            }

            const dueDate = new Date(task.dueDate + "T00:00:00");

            return dueDate >= today && dueDate <= nextSevenDays;
        })
        .sort((a, b) => a.dueDate.localeCompare(b.dueDate));

    // Show empty message if there are no upcoming tasks
    if (upcomingTasks.length === 0) {
        const message = document.createElement("p");
        message.className = "upcoming-empty";
        message.textContent = "No upcoming tasks. You're all caught up!";
        upcomingList.appendChild(message);
        return;
    }

    // Display upcoming tasks
    upcomingTasks.forEach(task => {

        const taskItem = document.createElement("div");
        taskItem.className = "upcoming-task";

        const taskInfo = document.createElement("div");
        taskInfo.className = "upcoming-task-info";

        const taskName = document.createElement("span");
        taskName.className = "upcoming-task-name";
        taskName.textContent = task.text;

        const taskDate = document.createElement("span");
        taskDate.className = "upcoming-task-date";

        const dueDate = new Date(task.dueDate + "T00:00:00");

        let dateLabel;

        if (dueDate.getTime() === today.getTime()) {
            dateLabel = "Today";
        } else if (dueDate.getTime() === tomorrow.getTime()) {
            dateLabel = "Tomorrow";
        } else {
            dateLabel = formatCalendarDate(task.dueDate);
        }

        taskDate.textContent = "📅 " + dateLabel;

        taskInfo.append(taskName, taskDate);
        taskItem.appendChild(taskInfo);

        upcomingList.appendChild(taskItem);
    });
}

// 5. Display tasks

function renderTasks() {

    todoList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {

        if (currentFilter === "active") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    filteredTasks.forEach(task => {

        const li = document.createElement("li");
        li.className = "todo-item";
        li.dataset.id = task.id;

        if (task.completed) {
            li.classList.add("completed");
        }

        // Create checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.dataset.action = "toggle";
        checkbox.setAttribute("aria-label", "Mark task as completed");

        // Create task text
        const span = document.createElement("span");
        span.className = "todo-text";
        span.textContent = task.text;

        // Task information container
const taskInfo = document.createElement("div");
taskInfo.className = "task-info";

taskInfo.appendChild(span);

// Due date below task name
if (task.dueDate) {
    const dueDate = document.createElement("span");
    dueDate.className = "task-due-date";

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const taskDueDate = new Date(task.dueDate + "T00:00:00");

    if (taskDueDate < today && !task.completed) {
        dueDate.classList.add("overdue");
        dueDate.textContent =
            "⚠ Overdue · " + formatCalendarDate(task.dueDate);
    } else {
        dueDate.textContent =
            "📅 Due: " + formatCalendarDate(task.dueDate);
    }

    taskInfo.appendChild(dueDate);

    // Display Task Notes
if (task.notes) {
    const notesText = document.createElement("span");
    notesText.className = "task-notes-display";
    notesText.textContent = "📝 " + task.notes;

    taskInfo.appendChild(notesText);
}
}

       
        // Create priority badge
        const priorityBadge = document.createElement("span");
        const priority = task.priority || "medium";
        priorityBadge.className = `priority-badge priority-${priority}`;
        priorityBadge.textContent = priority.toUpperCase();

        // Create category badge
        const categoryBadge = document.createElement("span");

        const category = task.category || "other";

        categoryBadge.className = `category-badge category-${category}`;

        const categoryNames = {
            study: "📚 Study",
            work: "💼 Work",
            personal: "🌸 Personal",
            other: "📌 Other"
        };

categoryBadge.textContent = categoryNames[category] || "📌 Other";
        // Create edit button
        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.innerHTML = '<i data-lucide="pencil"></i> Edit';
        editButton.className = "edit-btn";
        editButton.dataset.action = "edit";

        // Create delete button
        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.innerHTML = '<i data-lucide="trash-2"></i> Delete';
        deleteButton.className = "delete-btn";
        deleteButton.dataset.action = "delete";

        // Add all elements to list item
        li.append(
            checkbox,
            taskInfo,
            priorityBadge,
            categoryBadge,
            editButton,
            deleteButton
        );
    
            todoList.appendChild(li);
    });

    // Update empty message
    if (filteredTasks.length === 0) {
        emptyMessage.hidden = false;

        emptyMessage.textContent = tasks.length === 0
            ? "✨ No tasks yet. Add your first task!"
            : "✨ No tasks found in this filter.";
    } else {
        emptyMessage.hidden = true;
    }

    // Update remaining task count
    const remainingTasks = tasks.filter(task => !task.completed).length;

    taskCount.textContent =
        `${remainingTasks} ${remainingTasks === 1 ? "task" : "tasks"} remaining`;

   updateTaskSummary();
     updateProgress();
    updateUpcomingTasks();
    updateCelebration();
    lucide.createIcons();     
}


// 6. CREATE - Add a new task
todoForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const taskText = todoInput.value.trim();

    if (taskText === "") {
        return;
    }

   const newTask = {
        id: String(Date.now()),
        text: taskText,
        notes: todoNotes.value.trim(),
        completed: false,
        priority: priorityInput.value,
        category: categoryInput.value,
        dueDate: selectedDate
  }; 
    
 tasks.push(newTask);

    saveTasks();
    renderTasks();

    todoInput.value = "";
    todoNotes.value = "";
    dateInput.value = "";
    selectedDate = "";

    calendarDate = new Date();

    todoInput.focus();
});

// 7. EVENT DELEGATION - Handle Edit and Delete
todoList.addEventListener("click", function(event) {

    const button = event.target.closest("button[data-action]");

    if (!button || !todoList.contains(button)) {
        return;
    }

    const li = button.closest(".todo-item");
    const taskId = li.dataset.id;

    const task = tasks.find(item => item.id === taskId);

    if (!task) {
        return;
    }

    // UPDATE - Edit task
    
// UPDATE - Edit task and priority
if (button.dataset.action === "edit") {

    taskToEdit = task;

    editTaskInput.value = task.text;
    editTaskPriority.value = task.priority || "medium";
    editTaskCategory.value = task.category || "other";
    editTaskNotes.value = task.notes || "";
    editTaskDate.value = task.dueDate || "";

    editModal.hidden = false;

    editTaskInput.focus();
}

    // DELETE - Remove task
    if (button.dataset.action === "delete") {

    taskToDelete = taskId;

    modalDescription.textContent =
        `Are you sure you want to delete "${task.text}"? This action cannot be undone.`;

    deleteModal.hidden = false;

    confirmDeleteButton.focus();
 }
});

// 8. UPDATE - Mark task as completed
todoList.addEventListener("change", function(event) {

    if (event.target.matches('input[data-action="toggle"]')) {

        const li = event.target.closest(".todo-item");
        const taskId = li.dataset.id;

        const task = tasks.find(item => item.id === taskId);

        if (task) {
            task.completed = event.target.checked;

            saveTasks();
            renderTasks();
        }
    }
});

// 9. FILTER - All, Active and Completed
filterButtons.addEventListener("click", function(event) {

    const button = event.target.closest("button[data-filter]");

    if (!button || !filterButtons.contains(button)) {
        return;
    }

    currentFilter = button.dataset.filter;

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    renderTasks();
});

// 10. Clear all completed tasks
clearCompletedButton.addEventListener("click", function() {

    tasks = tasks.filter(task => !task.completed);

    saveTasks();
    renderTasks();
});

// 11. Initialize application
sessionStorage.removeItem("todoCelebrationShown");

loadTasks();
renderTasks();
displayDailyQuote();
lucide.createIcons();

// Cancel deletion
cancelDeleteButton.addEventListener("click", function() {
    deleteModal.hidden = true;
    taskToDelete = null;
});


// Confirm deletion
confirmDeleteButton.addEventListener("click", function() {

    if (taskToDelete === null) {
        return;
    }

    tasks = tasks.filter(task => task.id !== taskToDelete);

    saveTasks();
    renderTasks();

    deleteModal.hidden = true;
    taskToDelete = null;
});

// Close modal when clicking outside
deleteModal.addEventListener("click", function(event) {

    if (event.target === deleteModal) {
        deleteModal.hidden = true;
        taskToDelete = null;
    }
});

// Close modal using Escape
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape" && !deleteModal.hidden) {
        deleteModal.hidden = true;
        taskToDelete = null;
    }
})
// Cancel editing
cancelEditButton.addEventListener("click", function() {
    editModal.hidden = true;
    taskToEdit = null;
});

// Save edited task
saveEditButton.addEventListener("click", function() {

    if (!taskToEdit) return;

    const newText = editTaskInput.value.trim();

    if (newText === "") {
        alert("Task cannot be empty.");
        editTaskInput.focus();
        return;
    }

    if (newText.length > 150) {
        alert("Task cannot exceed 150 characters.");
        return;
    }

    taskToEdit.text = newText;
    taskToEdit.priority = editTaskPriority.value;
    taskToEdit.dueDate = editTaskDate.value;
    taskToEdit.category = editTaskCategory.value;
    taskToEdit.notes = editTaskNotes.value.trim();

    saveTasks();
    renderTasks();

    editModal.hidden = true;
    taskToEdit = null;
});
