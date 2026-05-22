import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { NoteService, Note } from '../../services/note.service';
import { UnitDetailsService } from '../../services/unit-details.service';

interface Unidad {
  id: number;
  name: string;
  description: string;
  status: string;
  period_start: string;
  period_end: string;
  courseId: number;
  
}

@Component({
  selector: 'app-unit-details',
  standalone: false,
  templateUrl: './unit-details.component.html',
  styleUrls: ['./unit-details.component.css']
})
export class UnitDetailsComponent implements OnInit {
  unidad: Unidad | null = null;
  editStatus: string = '';
  editPeriodStart: string = '';
  editPeriodEnd: string = '';
  notes: Note[] = [];
  unitId: number = 0;

  // Estados para agregar/editar nota
  showNoteForm = false;
  editingNoteIndex: number | null = null;
  noteForm: Partial<Note> = {
    title: '',
    content: '',
    reminders: '',
    summary: ''
  };

  private resetNoteForm() {
    this.noteForm = {
      title: '',
      content: '',
      reminders: '',
      summary: ''
    };
  }

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private noteService: NoteService,
    private unitDetailsService: UnitDetailsService
  ) {}

  ngOnInit() {
    this.unitId = +this.route.snapshot.paramMap.get('id')!;
    this.loadUnidad();
    this.loadNotes();
  }

  loadUnidad() {
    this.unitDetailsService.getUnit(this.unitId).subscribe((unidad: any) => {
      this.unidad = {
        id: unidad.id,
        name: unidad.name || unidad.title,
        description: unidad.description || '',
        status: unidad.status || '',
        period_start: unidad.period_start || '',
        period_end: unidad.period_end || '',
        courseId: unidad.courseId || unidad.course_id || 0
      };
      this.editStatus = this.unidad.status;
      this.editPeriodStart = this.unidad.period_start;
      this.editPeriodEnd = this.unidad.period_end;
    });
  }

  saveUnidad() {
    if (!this.unidad) return;
    const updated = {
      ...this.unidad,
      status: this.editStatus,
      period_start: this.editPeriodStart,
      period_end: this.editPeriodEnd
    };
    this.unitDetailsService.updateUnit(updated).subscribe(() => {
      this.loadUnidad();
    });
  }

  loadNotes() {
    this.noteService.getNotes(this.unitId).subscribe(notes => {
      // Ordenar por fecha descendente (más recientes primero)
      this.notes = [...notes].sort((a, b) => {
        const dateA = new Date(a.created_at || a.date || '').getTime();
        const dateB = new Date(b.created_at || b.date || '').getTime();
        return dateB - dateA;
      });
    });
  }

  goBack() {
    if (this.unidad)
      this.router.navigate(['/course-details', this.unidad.courseId]);
    else
      this.router.navigate(['/courses']);
  }

  addNote() {
    this.showNoteForm = true;
    this.editingNoteIndex = null;
    this.resetNoteForm();
  }

  editNote(index: number) {
    const note = this.notes[index];
    this.showNoteForm = true;
    this.editingNoteIndex = index;
    this.noteForm = {
      id: note.id,
      title: note.title,
      content: note.content,
      reminders: note.reminders || '',
      summary: note.summary
    };
  }

  saveNote() {
    if (!this.noteForm.title || !this.noteForm.content) return;
    const storedUser = localStorage.getItem('user');
    const userId = storedUser ? (JSON.parse(storedUser).id || JSON.parse(storedUser).userId || JSON.parse(storedUser).user_id) : 0;
    console.log('userId para la nota:', userId);
    const noteToSave: Note = {
      ...this.noteForm,
      unit_id: this.unitId,
      user_id: userId,
      reminders: this.noteForm.reminders || '',
      summary: this.noteForm.summary || '',
      content: this.noteForm.content || '',
      title: this.noteForm.title || '',
      id: this.noteForm.id || 0,
      created_at: this.noteForm.created_at || '',
      date: this.noteForm.date || ''
    } as Note;
    console.log('Nota a guardar:', noteToSave);
    if (this.editingNoteIndex !== null) {
      this.noteService.updateNote(noteToSave).subscribe(res => {
        console.log('Respuesta updateNote:', res);
        this.showNoteForm = false;
        this.editingNoteIndex = null;
        this.loadNotes();
      });
    } else {
      this.noteService.addNote(noteToSave).subscribe(res => {
        console.log('Respuesta addNote:', res);
        this.showNoteForm = false;
        this.loadNotes();
      });
    }
  }

  cancelNote() {
    this.showNoteForm = false;
    this.editingNoteIndex = null;
    this.resetNoteForm();
  }

  deleteNote(index: number) {
    const id = this.notes[index].id;
    if (id) {
      this.noteService.deleteNote(id).subscribe(() => {
        this.loadNotes();
      });
    }
  }
}
