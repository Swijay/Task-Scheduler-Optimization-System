class Task {
  constructor(name, priority, deadline, duration, profit) {
    this.name = name;
    this.priority = Number(priority);
    this.deadline = Number(deadline);
    this.duration = Number(duration);
    this.profit = Number(profit);
    this.weightedScore = 0;
  }
}

class MinHeap {
  constructor() {
    this.heap = [];
  }

  parent(index) {
    return Math.floor((index - 1) / 2);
  }

  leftChild(index) {
    return 2 * index + 1;
  }

  rightChild(index) {
    return 2 * index + 2;
  }

  insert(task) {
    this.heap.push(task);
    this.heapifyUp(this.heap.length - 1);
  }

  heapifyUp(index) {
    while (
      index > 0 &&
      this.heap[this.parent(index)].weightedScore > this.heap[index].weightedScore
    ) {
      this.swap(index, this.parent(index));
      index = this.parent(index);
    }
  }

  extractMin() {
    if (this.heap.length === 0) return null;

    if (this.heap.length === 1) {
      return this.heap.pop();
    }

    const minTask = this.heap[0];
    this.heap[0] = this.heap.pop();
    this.heapifyDown(0);

    return minTask;
  }

  heapifyDown(index) {
    let smallest = index;
    const left = this.leftChild(index);
    const right = this.rightChild(index);

    if (
      left < this.heap.length &&
      this.heap[left].weightedScore < this.heap[smallest].weightedScore
    ) {
      smallest = left;
    }

    if (
      right < this.heap.length &&
      this.heap[right].weightedScore < this.heap[smallest].weightedScore
    ) {
      smallest = right;
    }

    if (smallest !== index) {
      this.swap(index, smallest);
      this.heapifyDown(smallest);
    }
  }

  swap(i, j) {
    [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
  }

  getTasks() {
    return [...this.heap];
  }
}

let tasks = [];
let latestReport = "";

const taskForm = document.getElementById("taskForm");

taskForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("taskName").value.trim();
  const priority = document.getElementById("priority").value;
  const deadline = document.getElementById("deadline").value;
  const duration = document.getElementById("duration").value;
  const profit = document.getElementById("profit").value;

  if (!name || deadline <= 0 || duration <= 0 || profit <= 0) {
    alert("Please enter valid task details.");
    return;
  }

  const task = new Task(name, priority, deadline, duration, profit);
  tasks.push(task);

  taskForm.reset();
  renderTaskTable();
  updateStats(0, 0, 0);
});

function calculateWeightedScore(task) {
  const priorityWeight = Number(document.getElementById("priorityWeight").value);
  const profitWeight = Number(document.getElementById("profitWeight").value);

  return task.priority * priorityWeight + task.profit * profitWeight;
}

function renderTaskTable() {
  const tableBody = document.getElementById("taskTable");
  tableBody.innerHTML = "";

  tasks.forEach((task) => {
    task.weightedScore = calculateWeightedScore(task);

    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${task.name}</td>
      <td>${task.priority}</td>
      <td>${task.deadline}</td>
      <td>${task.duration}</td>
      <td>${task.profit}</td>
      <td>${task.weightedScore}</td>
    `;

    tableBody.appendChild(row);
  });

  document.getElementById("totalTasks").innerText = tasks.length;
}

function runScheduler() {
  if (tasks.length === 0) {
    alert("Please add tasks or load sample tasks first.");
    return;
  }

  const maxTime = Number(document.getElementById("maxTime").value);

  tasks.forEach((task) => {
    task.weightedScore = calculateWeightedScore(task);
  });

  const sortedTasks = [...tasks].sort((a, b) => {
    if (a.deadline === b.deadline) {
      return b.weightedScore - a.weightedScore;
    }
    return a.deadline - b.deadline;
  });

  displaySortedTasks(sortedTasks);

  const heap = new MinHeap();
  let totalTime = 0;
  let heapLogs = [];

  sortedTasks.forEach((task) => {
    heap.insert(task);
    totalTime += task.duration;

    heapLogs.push(
      `Inserted: ${task.name} | Score: ${task.weightedScore} | Total Time: ${totalTime}`
    );

    const allowedTime = Math.min(task.deadline, maxTime);

    if (totalTime > allowedTime) {
      const removedTask = heap.extractMin();
      totalTime -= removedTask.duration;

      heapLogs.push(
        `Removed: ${removedTask.name} because total time exceeded deadline/capacity.`
      );
    }
  });

  const scheduledTasks = heap
    .getTasks()
    .sort((a, b) => {
      if (a.deadline === b.deadline) {
        return b.weightedScore - a.weightedScore;
      }
      return a.deadline - b.deadline;
    });

  const scheduledNames = new Set(scheduledTasks.map((task) => task.name));

  const missedTasks = tasks.filter((task) => !scheduledNames.has(task.name));

  displayHeapLogs(heapLogs);
  generateTimeline(scheduledTasks);
  displayMissedTasks(missedTasks);
  generateReport(scheduledTasks, missedTasks);
}

function displaySortedTasks(sortedTasks) {
  let output = "";

  sortedTasks.forEach((task, index) => {
    output += `${index + 1}. ${task.name} | Deadline: ${task.deadline} | Duration: ${task.duration} | Priority: ${task.priority} | Score: ${task.weightedScore}\n`;
  });

  document.getElementById("sortedOutput").innerText = output;
}

function displayHeapLogs(logs) {
  document.getElementById("heapOutput").innerText = logs.join("\n");
}

function generateTimeline(scheduledTasks) {
  const timelineTable = document.getElementById("timelineTable");
  timelineTable.innerHTML = "";

  let currentTime = 0;
  let totalScore = 0;

  scheduledTasks.forEach((task, index) => {
    const start = currentTime;
    const end = currentTime + task.duration;
    currentTime = end;
    totalScore += task.weightedScore;

    const status = end <= task.deadline ? "Completed" : "Late";

    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${task.name}</td>
      <td>${start}</td>
      <td>${end}</td>
      <td>${task.deadline}</td>
      <td><span class="badge ${status === "Completed" ? "success" : "failed"}">${status}</span></td>
    `;

    timelineTable.appendChild(row);
  });

  updateStats(scheduledTasks.length, tasks.length - scheduledTasks.length, totalScore);
}

function displayMissedTasks(missedTasks) {
  const missedList = document.getElementById("missedList");

  if (missedTasks.length === 0) {
    missedList.innerHTML = "No missed tasks. All selected tasks are scheduled successfully.";
    return;
  }

  missedList.innerHTML = "";

  missedTasks.forEach((task) => {
    const div = document.createElement("div");
    div.className = "missed-item";

    div.innerHTML = `
      <strong>${task.name}</strong><br>
      Deadline: ${task.deadline}, Duration: ${task.duration}, Priority: ${task.priority}, Score: ${task.weightedScore}
    `;

    missedList.appendChild(div);
  });
}

function generateReport(scheduledTasks, missedTasks) {
  const totalScore = scheduledTasks.reduce((sum, task) => sum + task.weightedScore, 0);
  const totalProfit = scheduledTasks.reduce((sum, task) => sum + task.profit, 0);
  const completionRate = ((scheduledTasks.length / tasks.length) * 100).toFixed(2);

  let currentTime = 0;
  let timelineText = "";

  scheduledTasks.forEach((task, index) => {
    const start = currentTime;
    const end = start + task.duration;
    currentTime = end;

    timelineText += `${index + 1}. ${task.name} | Start: ${start} | End: ${end} | Deadline: ${task.deadline}\n`;
  });

  latestReport = `
TASK SCHEDULER OPTIMIZATION SYSTEM REPORT
----------------------------------------

Total Tasks: ${tasks.length}
Scheduled Tasks: ${scheduledTasks.length}
Missed Tasks: ${missedTasks.length}
Completion Rate: ${completionRate}%
Total Weighted Score: ${totalScore}
Total Profit: ${totalProfit}

OPTIMIZED EXECUTION TIMELINE
----------------------------
${timelineText}

MISSED TASKS
------------
${missedTasks.length === 0 ? "No missed tasks." : missedTasks.map(task => task.name).join("\n")}

ALGORITHM USED
--------------
1. Tasks are sorted by earliest deadline.
2. Each task is inserted into a Min Heap based on weighted score.
3. If total execution time exceeds allowed time/deadline, the task with lowest score is removed.
4. Remaining tasks are scheduled in optimized order.
5. Final score, missed tasks, and timeline are generated.

DSA CONCEPTS USED
-----------------
- Array/List
- Sorting
- Priority Queue
- Min Heap
- Greedy Algorithm
- Timeline Simulation
`;

  document.getElementById("reportOutput").innerText = latestReport;
}

function updateStats(scheduled, missed, score) {
  document.getElementById("totalTasks").innerText = tasks.length;
  document.getElementById("scheduledTasks").innerText = scheduled;
  document.getElementById("missedTasks").innerText = missed;
  document.getElementById("totalScore").innerText = score;
}

function loadSampleTasks() {
  tasks = [
    new Task("Design Database Schema", 5, 4, 2, 90),
    new Task("Build Authentication Module", 4, 7, 3, 120),
    new Task("Create Dashboard UI", 3, 6, 2, 80),
    new Task("Write API Documentation", 2, 10, 2, 50),
    new Task("Optimize Backend Queries", 5, 8, 4, 150),
    new Task("Fix Critical Bugs", 5, 5, 2, 130),
    new Task("Prepare Deployment Script", 3, 12, 3, 70),
    new Task("Write Unit Tests", 4, 9, 3, 100)
  ];

  renderTaskTable();
  runScheduler();
}

function clearTasks() {
  tasks = [];
  latestReport = "";

  renderTaskTable();

  document.getElementById("sortedOutput").innerText = "No sorted output yet.";
  document.getElementById("heapOutput").innerText = "No heap output yet.";
  document.getElementById("timelineTable").innerHTML = "";
  document.getElementById("missedList").innerText = "No missed tasks yet.";
  document.getElementById("reportOutput").innerText = "Run optimization to generate report.";

  updateStats(0, 0, 0);
}

function downloadReport() {
  if (!latestReport) {
    alert("Please run optimization first.");
    return;
  }

  const blob = new Blob([latestReport], { type: "text/plain" });
  const link = document.createElement("a");

  link.href = URL.createObjectURL(blob);
  link.download = "schedule_report.txt";
  link.click();

  URL.revokeObjectURL(link.href);
}