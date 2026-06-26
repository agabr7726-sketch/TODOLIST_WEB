package com.mycompany.todolistapp;

import java.util.Scanner;

public class ToDoListApp {

    public static void main(String[] args) {

        Scanner input = new Scanner(System.in);
        TaskManager manager = new TaskManager();

        while (true) {

            System.out.println("\n===== TO DO LIST =====");
            System.out.println("1. Add Task");
            System.out.println("2. Show Tasks");
            System.out.println("3. Search Task");
            System.out.println("4. Delete Task");
            System.out.println("5. Exit");
            System.out.print("Choose: ");

            int choice = input.nextInt();

            switch (choice) {

                case 1:

                    System.out.print("Enter ID: ");
                    int id = input.nextInt();
                    input.nextLine();

                    System.out.print("Enter Title: ");
                    String title = input.nextLine();

                    System.out.print("Enter Description: ");
                    String description = input.nextLine();

                    System.out.print("Enter Priority: ");
                    int priority = input.nextInt();
                    input.nextLine();

                    System.out.print("Enter Due Date: ");
                    String dueDate = input.nextLine();

                    System.out.print("Enter Status: ");
                    String status = input.nextLine();

                    Task task = new Task(id, title, description, priority, dueDate, status);

                    manager.addTask(task);

                    break;

                case 2:

                    manager.showTasks();

                    break;

                case 3:

                    System.out.print("Enter ID: ");
                    int searchId = input.nextInt();

                    manager.searchTask(searchId);

                    break;

                case 4:

                    System.out.print("Enter ID: ");
                    int deleteId = input.nextInt();

                    manager.deleteTask(deleteId);

                    break;

                case 5:

                    System.out.println("Update Task (We'll complete it later)");

                    break;

                case 6:

                    System.out.println("Good Bye");

                    return;

                default:

                    System.out.println("Invalid Choice");

            }
        }
    }
}
