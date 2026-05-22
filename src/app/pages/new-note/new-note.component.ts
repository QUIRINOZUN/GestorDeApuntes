import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NotesService } from '../../services/notes.service';

@Component({
  selector: 'app-new-note',
  
  templateUrl: './new-note.component.html',
  styleUrls: ['./new-note.component.css'],
  standalone: false
})
export class NewNoteComponent {
  unidadId: string = '';
  tema: string = '';
  contenido: string = '';
  sintesis: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private notesService: NotesService
  ) {}

  ngOnInit() {
    this.unidadId = this.route.snapshot.paramMap.get('unidadId') || '';
  }

  guardarNota() {
    if (!this.tema || !this.contenido || !this.sintesis) {
      alert('Por favor, completa todos los campos.');
      return;
    }

    const nuevaNota = {
      unidadId: this.unidadId,
      tema: this.tema,
      contenido: this.contenido,
      sintesis: this.sintesis
    };

    this.notesService.agregarNota(nuevaNota).subscribe((res) => {
      if (res.success) {
        alert('Nota guardada correctamente.');
        this.router.navigate(['/unit-details', this.unidadId]);
      } else {
        alert('Error al guardar la nota.');
      }
    });
  }
}
