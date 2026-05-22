import { Component, OnInit } from '@angular/core';
// ... (resto de imports)

// (El resto del archivo permanece igual hasta la definición de la clase)
// Métodos utilitarios deben ir dentro de la clase CourseDetailsComponent:
//
// class CourseDetailsComponent implements OnInit { ... }
//
// Los métodos getNotesByUnit y hasNotesForUnit deben ir dentro de la clase, así:
//
// export class CourseDetailsComponent implements OnInit {
//   ...
//   getNotesByUnit(unitId: number): Note[] {
//     return this.notes.filter(n => n.unit_id === unitId);
//   }
//   hasNotesForUnit(unitId: number): boolean {
//     return this.getNotesByUnit(unitId).length > 0;
//   }
//   ...
// }
import { ActivatedRoute, Router } from '@angular/router';
import { CourseService } from '../../services/course.service';
import { Course, Unit } from '../../models/course.model';
import { NoteService, Note } from '../../services/note.service';

interface CourseProperty {
  name: string;
  value: string;
}

@Component({
  selector: 'app-course-details',
  standalone: false,
  templateUrl: './course-details.component.html',
  styleUrls: ['./course-details.component.css']
})
export class CourseDetailsComponent implements OnInit {
  today: Date = new Date();
  courseId: number = 0;
  course: Course | null = null;
  properties: CourseProperty[] = [];
  units: Unit[] = [];
  editing: boolean = false;

  // Para formulario de nueva unidad
  showNewUnitForm: boolean = false;
  newUnit: { name: string; description: string } = { name: '', description: '' };

  // Notas
  notes: Note[] = [];
  showNewNoteForm: boolean = false;
  newNote: { title: string; content: string; unit_id: number | null; keyConcepts?: string; summary?: string } = { title: '', content: '', unit_id: null, keyConcepts: '', summary: '' };
  userId: number = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private courseService: CourseService,
    private noteService: NoteService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.courseId = +params['id'];
      if (this.courseId) {
        this.loadCourse();
        this.loadUnits();
        this.loadNotes();
      }
    });
    // Obtener userId del localStorage
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      this.userId = user.id || user.userId || user.user_id;
    }
  }

  loadCourse() {
    this.courseService.getCourseById(this.courseId).subscribe(course => {
      this.course = course;
      // Cargar todas las propiedades personalizadas del campo properties (JSON)
      let customProps: CourseProperty[] = [];
      if (Array.isArray(course.properties)) {
        customProps = course.properties.map((p: any) => ({ name: p.name, value: p.value }));
      } else if (typeof course.properties === 'string') {
        try {
          const arr = JSON.parse(course.properties);
          if (Array.isArray(arr)) {
            customProps = arr.map((p: any) => ({ name: p.name, value: p.value }));
          }
        } catch {}
      }
      // Siempre incluir la propiedad fija 'Profesor'
      this.properties = [
        { name: 'Profesor', value: course.instructor || '' },
        ...customProps.filter(p => p.name !== 'Profesor')
      ];
    });
  }

  loadUnits() {
    this.courseService.getUnits(this.courseId).subscribe(units => {
      this.units = units;
    });
  }

  // Notas
  loadNotes() {
    this.noteService.getNotesByCourse(this.courseId).subscribe(res => {
      this.notes = res.notas || [];
    });
  }

  showAddNoteForm() {
    this.showNewNoteForm = true;
    this.newNote = { title: '', content: '', unit_id: null, keyConcepts: '', summary: '' };
  }

  cancelNewNote() {
    this.showNewNoteForm = false;
    this.newNote = { title: '', content: '', unit_id: null, keyConcepts: '', summary: '' };
  }

  addNote() {
    // DEBUG: Mostrar valores antes de validar
    console.log('DEBUG newNote:', this.newNote, 'unit_id:', this.newNote.unit_id, 'title:', this.newNote.title, 'content:', this.newNote.content, 'userId:', this.userId);
    const unitIdNum = Number(this.newNote.unit_id);
    console.log('DEBUG unitIdNum:', unitIdNum, 'typeof:', typeof unitIdNum);
    // Validar que unit_id sea un número válido
    if (!this.newNote.title || !this.newNote.content || !unitIdNum || !this.userId) {
      alert('Completa todos los campos de la nota y selecciona una unidad.');
      return;
    }
    this.noteService.addNote({
      title: this.newNote.title,
      content: this.newNote.content,
      keyConcepts: this.newNote.keyConcepts,
      summary: this.newNote.summary,
      user_id: this.userId,
      unit_id: unitIdNum
    } as any).subscribe(() => {
      this.newNote = { title: '', content: '', unit_id: null, keyConcepts: '', summary: '' };
      this.showNewNoteForm = false;
      this.loadNotes();
    });
  }

  addProperty() {
    this.properties.push({ name: '', value: '' });
  }

  showAddUnitForm() {
    this.showNewUnitForm = true;
    this.newUnit = { name: '', description: '' };
  }

  cancelNewUnit() {
    this.showNewUnitForm = false;
    this.newUnit = { name: '', description: '' };
  }

  addUnit() {
    if (!this.newUnit.name) {
      alert('El nombre de la unidad es obligatorio.');
      return;
    }
    const newUnit: Unit = {
      id: 0, // Valor temporal, el backend debe asignar el id real
      courseId: this.courseId,
      name: this.newUnit.name,
      description: this.newUnit.description,
      startDate: new Date(), // O asigna una fecha válida si es necesario
      endDate: new Date(), // O asigna una fecha válida si es necesario
      status: 'not_started',
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.courseService.addUnit(newUnit).subscribe(() => {
      this.loadUnits();
      this.cancelNewUnit();
    });
  }

  removeUnit(index: number) {
    const unit = this.units[index];
    if (unit && unit.id) {
      this.courseService.deleteUnit(unit.id).subscribe(() => {
        this.loadUnits();
      });
    }
  }

  saveChanges() {
    if (!this.course) return;
    // Actualizar nombre y propiedades
    const updatedCourse: Course = {
      ...this.course,
      name: this.course?.name || '',
      instructor: this.getPropertyValue('Profesor'),
      description: this.course?.description || '',
      // Guardar propiedades personalizadas (excluyendo 'Profesor')
      properties: this.properties.filter(p => p.name && p.name !== 'Profesor')
    };
    this.courseService.updateCourse(updatedCourse).subscribe(() => {
      this.editing = false;
      this.loadCourse();
    });
  }

  cancelChanges() {
    this.editing = false;
    this.loadCourse();
  }

  onEdit() {
    this.editing = true;
  }

  getPropertyValue(name: string): string {
    const prop = this.properties.find(p => p.name === name);
    return prop ? prop.value : '';
  }

  goToUnitDetails(index: number) {
    const unit = this.units[index];
    if (unit && unit.id) {
      this.router.navigate(['/unit-details', unit.id]);
    }
  }

  getUnitNameById(unitId: number): string {
    const unit = this.units.find(u => u.id === unitId);
    return unit ? unit.name : 'Sin unidad';
  }

  // Métodos utilitarios para la plantilla
  getNotesByUnit(unitId: number): Note[] {
    return this.notes.filter(n => n.unit_id === unitId);
  }
  hasNotesForUnit(unitId: number): boolean {
    return this.getNotesByUnit(unitId).length > 0;
  }

  deleteCourse() {
    if (this.course && this.userId && confirm('¿Estás seguro de que deseas eliminar este curso? Esta acción no se puede deshacer.')) {
      this.courseService.deleteCourse(this.course.id, this.userId).subscribe(() => {
        this.router.navigate(['/courses']);
      });
    }
  }
}
