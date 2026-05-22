import { Component } from '@angular/core';

interface StudentProperty {
  name: string;
  value: string;
}

@Component({
  selector: 'app-student-info',
  standalone: false,
  templateUrl: './student-info.component.html',
  styleUrls: ['./student-info.component.css']
})
export class StudentInfoComponent {
  properties: StudentProperty[] = [
    { name: 'Nombre completo', value: 'Ing. Juan Carlos Morales Ponce' },
    { name: 'Correo electrónico', value: 'juan.morales@universidad.edu' },
    { name: 'Matrícula', value: 'A01234567' },
    { name: 'Carrera', value: 'Ingeniería en Sistemas' },
    { name: 'Semestre', value: '8° Semestre' }
  ];
  newPropertyName: string = '';
  newPropertyValue: string = '';
  editing: boolean = false;

  addProperty() {
    this.properties.push({ name: '', value: '' });
  }

  removeProperty(index: number) {
    this.properties.splice(index, 1);
  }

  saveChanges() {
    // Aquí puedes integrar lógica para guardar en backend o localStorage
    this.editing = false;
    alert('Cambios guardados correctamente.');
  }

  cancelChanges() {
    // Aquí puedes restaurar los valores originales si lo deseas
    this.editing = false;
    // Recargar o restaurar desde backend/localStorage si aplica
  }

  onEdit() {
    this.editing = true;
  }
}
