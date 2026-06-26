package com.mycompany.todolistapp;

import java.util.ArrayList;

public class TaskManager {

    private ArrayList<Task> tasks = new ArrayList<>();

    public void addTask(Task task) {
        tasks.add(task);
    }

    public void showTasks() {
        if (tasks.isEmpty()) {

            System.out.println("No Tasks Found");
            return;
        }
        for (Task task : tasks) {
            System.out.println(task);
        }

    }

    public void searchTask(int id) {

        for (Task task : tasks) {

            if (task.getId() == id) {
                System.out.println(task);
                return;
            }

        }

        System.out.println("Task Not Found");

    }

    public void deleteTask(int id) {

        for (int i = 0; i < tasks.size(); i++) {

            if (tasks.get(i).getId() == id) {

                tasks.remove(i);
                System.out.println("Task Deleted Successfully.");
                return;
            }
        }

        System.out.println("Task Not Found.");
    }

    public void updateTask(int id, String newStatus) {

        for (Task task : tasks) {

            if (task.getId() == id) {
                task.setStatus(newStatus);
                System.out.println("Task Updated Successfully");
                return;
            }
        }

        System.out.println("Task Not Found");
    }
}
