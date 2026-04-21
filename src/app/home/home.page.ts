import { Component, OnInit, Pipe, PipeTransform } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, AlertController } from '@ionic/angular';
import { TaskService } from '../services/task.service';
import { Category, Task } from '../models/task.model';
import { add, addCircle, pricetag, pencilOutline, trashOutline, checkmarkCircle, ellipseOutline, createOutline, clipboardOutline } from 'ionicons/icons';
import { addIcons } from 'ionicons';

@Pipe({ name: 'completedCount', standalone: true })
export class CompletedCountPipe implements PipeTransform {
  transform(tasks: Task[]): number {
    return tasks.filter(t => t.completed).length;
  }
}

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule, CompletedCountPipe]
})
export class HomePage implements OnInit {

  tasks: Task[] = [];
  categories: Category[] = [];
  selectedCategoryId: string | null = null;

  constructor(
    private taskService: TaskService,
    private alertCtrl: AlertController
  ) {

    addIcons({
        add,
        addCircle,
        pricetag,
        pencilOutline,
        trashOutline,
        checkmarkCircle,
        ellipseOutline,
        createOutline,
        clipboardOutline
      });
    
  }

  ngOnInit() {
    this.taskService.categories$.subscribe(cats => {
      this.categories = cats;
    });
    this.taskService.tasks$.subscribe(() => {
      this.refreshTasks();
    });
  }

  refreshTasks() {
    this.tasks = this.taskService.getTasksByCategory(this.selectedCategoryId);
  }

  filterByCategory(categoryId: string | null) {
    this.selectedCategoryId = categoryId;
    this.refreshTasks();
  }

  async addTask() {
    const catOptions = this.categories.map(c => ({
      type: 'radio' as const,
      label: c.name,
      value: c.id
    }));

    const alert = await this.alertCtrl.create({
      header: 'Nueva tarea',
      inputs: [
        { name: 'title', type: 'text', placeholder: 'Nombre de la tarea' },
        ...catOptions
      ],
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Agregar',
          handler: (data) => {
            if (data?.trim?.() || typeof data === 'string') {
              this.taskService.addTask(data, this.selectedCategoryId);
            } else if (data?.title?.trim()) {
              this.taskService.addTask(data.title.trim(), this.selectedCategoryId);
            }
          }
        }
      ]
    });
    await alert.present();
  }

  async editTask(task: Task) {
    const alert = await this.alertCtrl.create({
      header: 'Editar tarea',
      inputs: [
        { name: 'title', type: 'text', value: task.title }
      ],
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Guardar',
          handler: (data) => {
            if (data.title?.trim()) {
              this.taskService.editTask(task.id, data.title.trim());
            }
          }
        }
      ]
    });
    await alert.present();
  }

  toggleTask(id: string) {
    this.taskService.toggleTask(id);
  }

  deleteTask(id: string) {
    this.taskService.deleteTask(id);
  }

  async addCategory() {
    const alert = await this.alertCtrl.create({
      header: 'Nueva categoría',
      inputs: [
        { name: 'name', type: 'text', placeholder: 'Nombre (ej: Trabajo)' },
        { name: 'color', type: 'text', placeholder: 'Color hex (ej: #3498db)' }
      ],
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Crear',
          handler: (data) => {
            if (data.name?.trim()) {
              this.taskService.addCategory(data.name.trim(), data.color || '#3498db');
            }
          }
        }
      ]
    });
    await alert.present();
  }

  async editCategory(cat: Category) {
    const alert = await this.alertCtrl.create({
      header: 'Editar categoría',
      inputs: [
        { name: 'name', type: 'text', value: cat.name },
        { name: 'color', type: 'text', value: cat.color }
      ],
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Guardar',
          handler: (data) => {
            if (data.name?.trim()) {
              this.taskService.editCategory(cat.id, data.name.trim(), data.color || cat.color);
            }
          }
        }
      ]
    });
    await alert.present();
  }

  async deleteCategory(cat: Category) {
    const alert = await this.alertCtrl.create({
      header: '¿Eliminar categoría?',
      message: `Las tareas de "${cat.name}" quedarán sin categoría.`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          role: 'destructive',
          handler: () => this.taskService.deleteCategory(cat.id)
        }
      ]
    });
    await alert.present();
  }

  getCategoryName(categoryId: string | null): string {
    if (!categoryId) return '';
    return this.categories.find(c => c.id === categoryId)?.name || '';
  }

  getCategoryColor(categoryId: string | null): string {
    if (!categoryId) return '#aaa';
    return this.categories.find(c => c.id === categoryId)?.color || '#aaa';
  }
}