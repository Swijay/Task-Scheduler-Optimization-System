# Algorithm Explanation

## Project Name

Task Scheduler Optimization System

## Objective

The objective of this project is to schedule tasks in an optimized order while considering:

- Priority
- Deadline
- Execution time
- Profit / importance score
- Maximum available time

## Algorithm Used

This project uses a Greedy Scheduling Algorithm with a Priority Queue implemented using Min Heap.

## Step-by-Step Working

### Step 1: Take Task Input

Each task contains:

- Task name
- Priority
- Deadline
- Duration
- Profit score

### Step 2: Calculate Weighted Score

Each task gets a weighted score.

Formula:

```text
Weighted Score = Priority × Priority Weight + Profit × Profit Weight