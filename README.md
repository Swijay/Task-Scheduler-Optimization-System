# Task Scheduler Optimization System

## Project Overview

The **Task Scheduler Optimization System** is a DSA-based scheduling project that assigns tasks to an optimized execution order based on priority, deadline, execution time, and profit/importance score.

This project demonstrates how scheduling algorithms are used in operating systems, project management tools, cloud computing platforms, companies, and CPU schedulers.

The system uses **Sorting, Priority Queue, Min Heap, and Greedy Algorithm** to maximize total task score while reducing missed deadlines.

---

## Problem Statement

In real-world systems, there are many tasks but limited time and resources. Every task may have a different deadline, duration, priority, and importance score.

The challenge is to decide:

* Which task should be executed first?
* Which tasks should be selected?
* Which tasks may miss deadlines?
* How can total score/profit be maximized?

This project solves the problem using a constraint-aware scheduling approach.

---

## DSA Concepts Used

| DSA Concept         | Purpose                                                 |
| ------------------- | ------------------------------------------------------- |
| Array/List          | Stores task objects                                     |
| Sorting             | Sorts tasks by earliest deadline                        |
| Priority Queue      | Selects tasks based on weighted score                   |
| Min Heap            | Removes lowest-value task when time limit is exceeded   |
| Greedy Algorithm    | Makes locally optimal decisions to maximize total score |
| Timeline Simulation | Shows task execution order                              |

---

## Algorithm Explanation

1. Take task input from the user.
2. Validate task name, priority, deadline, duration, and profit.
3. Calculate weighted score using priority and profit.
4. Sort tasks by earliest deadline.
5. Insert each task into a Min Heap.
6. Track total execution time.
7. If total execution time exceeds deadline or maximum available time, remove the task with the lowest weighted score.
8. Generate optimized execution timeline.
9. Display completed tasks, missed tasks, and total score.
10. Generate downloadable performance report.

---

## Features

* Add custom tasks
* Load sample tasks
* Sort tasks by deadline
* Priority Queue / Heap-based optimization
* Greedy scheduling algorithm
* What-if controls for priority/profit weight
* Execution timeline generation
* Missed deadline detection
* Total score/profit calculation
* Downloadable report
* Responsive dashboard UI

---

## Folder Structure

```text
Task-Scheduler-Optimization-System/
│
├── data/
│   └── sample_tasks.json
│
├── src/
│   └── notes.txt
│
├── outputs/
│   └── schedule_report.txt
│
├── images/
│   └── dashboard-screenshot.png
│
├── docs/
│   └── algorithm-explanation.md
│
├── index.html
├── styles.css
├── app.js
├── README.md
├── requirements.txt
├── .gitignore
└── main.py
```

---

## How to Run

### Method 1: Open Directly

Open the `index.html` file in your browser.

### Method 2: Using VS Code Live Server

```bash
code .
```

Then right-click `index.html` and click:

```text
Open with Live Server
```

---

## Sample Input

| Task                        | Priority | Deadline | Duration | Profit |
| --------------------------- | -------: | -------: | -------: | -----: |
| Design Database Schema      |        5 |        4 |        2 |     90 |
| Build Authentication Module |        4 |        7 |        3 |    120 |
| Create Dashboard UI         |        3 |        6 |        2 |     80 |
| Write API Documentation     |        2 |       10 |        2 |     50 |
| Optimize Backend Queries    |        5 |        8 |        4 |    150 |
| Fix Critical Bugs           |        5 |        5 |        2 |    130 |

---

## Sample Output

```text
Total Tasks: 8
Scheduled Tasks: 6
Missed Tasks: 2
Total Weighted Score: 720

Optimized Execution Timeline:
1. Design Database Schema | Start: 0 | End: 2 | Deadline: 4
2. Fix Critical Bugs | Start: 2 | End: 4 | Deadline: 5
3. Build Authentication Module | Start: 4 | End: 7 | Deadline: 7
```

---

## Screenshots

Add screenshots inside the `images/` folder:

```text
images/dashboard.png
images/task-input.png
images/sorted-output.png
images/heap-output.png
images/optimized-timeline.png
images/final-report.png
```

---

## Learning Outcomes

After completing this project, I learned:

* How scheduling optimization works
* How operating systems and project tools use scheduling logic
* How to implement priority queue using heap
* How greedy algorithms solve optimization problems
* How to calculate missed deadlines and performance metrics
* How to build a GitHub-ready DSA project with a clean UI

---

## Tech Stack

* HTML
* CSS
* JavaScript
* Greedy Algorithm
* Priority Queue
* Min Heap
* Sorting
* Browser-based Dashboard

---

## Future Improvements

* Add drag-and-drop task editing
* Add resource allocation
* Add skill-based scheduling
* Add calendar view
* Add local storage
* Add CP-SAT/ILP solver backend
* Add export to CSV/PDF

---

## Author

**Swijay Singh**

Built as a DSA portfolio project for demonstrating scheduling optimization, priority queue, heap, and greedy algorithm concepts.
