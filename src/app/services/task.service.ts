import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Category, Task } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {

  private tasks: Task[] = [];
  private categories: Category[] = [];

  tasks$ = new BehaviorSubject<Task[]>([]);
  categories$ = new BehaviorSubject<Category[]>([]);

  constructor() {
    this.loadFromStorage();
  }

  // ── CATEGORÍAS ──────────────────────────────

  addCategory(name: string, color: string) {
    const newCat: Category = {
      id: Date.now().toString(),
      name,
      color
    };
    this.categories.push(newCat);
    this.saveAndEmit();
  }

  editCategory(id: string, name: string, color: string) {
    const cat = this.categories.find(c => c.id === id);
    if (cat) {
      cat.name = name;
      cat.color = color;
      this.saveAndEmit();
    }
  }

  deleteCategory(id: string) {
    this.categories = this.categories.filter(c => c.id !== id);
    this.tasks = this.tasks.map(t =>
      t.categoryId === id ? { ...t, categoryId: null } : t
    );
    this.saveAndEmit();
  }

  // ── TAREAS ───────────────────────────────────

  addTask(title: string, categoryId: string | null = null) {
    const newTask: Task = {
      id: Date.now().toString(),
      title,
      completed: false,
      categoryId
    };
    this.tasks.push(newTask);
    this.saveAndEmit();
  }

  toggleTask(id: string) {
    const task = this.tasks.find(t => t.id === id);
    if (task) {
      task.completed = !task.completed;
      this.saveAndEmit();
    }
  }

  deleteTask(id: string) {
    this.tasks = this.tasks.filter(t => t.id !== id);
    this.saveAndEmit();
  }

  getTasksByCategory(categoryId: string | null): Task[] {
    if (categoryId === null) return this.tasks;
    return this.tasks.filter(t => t.categoryId === categoryId);
  }

  // ── ALMACENAMIENTO ───────────────────────────

  private saveAndEmit() {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
    localStorage.setItem('categories', JSON.stringify(this.categories));
    this.tasks$.next([...this.tasks]);
    this.categories$.next([...this.categories]);
  }

  private loadFromStorage() {
    const t = localStorage.getItem('tasks');
    const c = localStorage.getItem('categories');
    this.tasks = t ? JSON.parse(t) : [];
    this.categories = c ? JSON.parse(c) : [];
    this.tasks$.next([...this.tasks]);
    this.categories$.next([...this.categories]);
  }

  editTask(id: string, title: string) {
    const task = this.tasks.find(t => t.id === id);
    if (task) {
      task.title = title;
      this.saveAndEmit();
    }
  }
}