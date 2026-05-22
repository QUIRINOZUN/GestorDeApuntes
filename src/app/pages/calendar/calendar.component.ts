import { Component, OnInit } from '@angular/core';
import { CalendarService, CalendarEvent } from '../../services/calendar.service';

@Component({
  selector: 'app-calendar',
  standalone: false,
  templateUrl: './calendar.component.html',
  styleUrls: ['./calendar.component.css']
})
export class CalendarComponent implements OnInit {
  currentDate: Date = new Date();
  events: CalendarEvent[] = [];
  selectedDate: string = '';
  showEventForm = false;
  newEvent: CalendarEvent = { title: '', date: '', description: '' };
  userId: number = Number(localStorage.getItem('user_id') || 0);
  highlightedDate: string = '';
  viewMode: 'month' | 'week' = 'month'; // Add this line to declare viewMode

  // Properties for week view
  selectedMonth: number = this.currentDate.getMonth();
  selectedYear: number = this.currentDate.getFullYear();
  selectedWeek: number = 0;

  /**
   * Formatea una fecha como YYYY-MM-DD con ceros a la izquierda
   */
  formatDate(year: number, month: number, day: number): string {
    return `${year}-${(month + 1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
  }

  constructor(private calendarService: CalendarService) {}

  ngOnInit(): void {
    this.loadEvents();
  }

  loadEvents() {
    this.calendarService.getEvents(this.userId).subscribe({
      next: (events) => this.events = events,
      error: (err) => {
        this.events = [];
        console.error('Error cargando eventos:', err);
      }
    });
  }

  get month(): number {
    return this.viewMode === 'month' ? this.currentDate.getMonth() : this.selectedMonth;
  }
  get year(): number {
    return this.viewMode === 'month' ? this.currentDate.getFullYear() : this.selectedYear;
  }
  get daysInMonth(): number {
    return new Date(this.year, this.month + 1, 0).getDate();
  }
  get firstDayOfWeek(): number {
    return new Date(this.year, this.month, 1).getDay();
  }
  // NUEVO: Día actual
  get today(): string {
    const now = new Date();
    return `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, '0')}-${now.getDate().toString().padStart(2, '0')}`;
  }
  // NUEVO: Semanas del mes
  get weeksInMonth(): number[] {
    const firstDay = new Date(this.year, this.month, 1).getDay();
    const days = this.daysInMonth;
    return Array.from({ length: Math.ceil((firstDay + days) / 7) }, (_, i) => i);
  }
  // NUEVO: Obtener semana actual del mes
  getCurrentWeekOfMonth(): number {
    const today = new Date();
    if (today.getMonth() !== this.month || today.getFullYear() !== this.year) return 0;
    const day = today.getDate();
    const firstDay = new Date(this.year, this.month, 1).getDay();
    return Math.floor((firstDay + day - 1) / 7);
  }
  // NUEVO: Días de la semana seleccionada
  getDaysOfWeek(week: number): number[] {
    const firstDay = this.firstDayOfWeek;
    const start = week * 7;
    return Array.from({ length: 7 }, (_, i) => {
      const day = start + i - firstDay + 1;
      return day > 0 && day <= this.daysInMonth ? day : 0;
    });
  }

  prevMonth() {
    if (this.viewMode === 'month') {
      this.currentDate = new Date(this.year, this.month - 1, 1);
    } else {
      if (this.selectedWeek > 0) {
        this.selectedWeek--;
      } else {
        if (this.selectedMonth === 0) {
          this.selectedMonth = 11;
          this.selectedYear--;
        } else {
          this.selectedMonth--;
        }
        this.selectedWeek = this.getWeeksInMonth(this.selectedYear, this.selectedMonth).length - 1;
      }
    }
  }
  nextMonth() {
    if (this.viewMode === 'month') {
      this.currentDate = new Date(this.year, this.month + 1, 1);
    } else {
      const weeks = this.getWeeksInMonth(this.selectedYear, this.selectedMonth).length;
      if (this.selectedWeek < weeks - 1) {
        this.selectedWeek++;
      } else {
        if (this.selectedMonth === 11) {
          this.selectedMonth = 0;
          this.selectedYear++;
        } else {
          this.selectedMonth++;
        }
        this.selectedWeek = 0;
      }
    }
  }
  // NUEVO: Obtener semanas de un mes
  getWeeksInMonth(year: number, month: number): number[] {
    const firstDay = new Date(year, month, 1).getDay();
    const days = new Date(year, month + 1, 0).getDate();
    return Array.from({ length: Math.ceil((firstDay + days) / 7) }, (_, i) => i);
  }
  selectDate(day: number) {
    this.selectedDate = `${this.year}-${(this.month + 1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
    this.showEventForm = false;
    this.highlightedDate = this.selectedDate;
  }
  openEventForm(day: number) {
    this.selectDate(day);
    this.newEvent = { title: '', date: this.selectedDate, description: '' };
    this.showEventForm = true;
  }
  isEditing: boolean = false;
  editingEventId: number | null = null;

  saveEvent() {
    if (this.newEvent.title && this.newEvent.date) {
      this.newEvent.user_id = this.userId;
      if (this.isEditing && this.editingEventId) {
        // Editar evento existente
        const updatedEvent = { ...this.newEvent, id: this.editingEventId };
        this.calendarService.updateEvent(updatedEvent).subscribe({
          next: () => {
            this.loadEvents();
            this.showEventForm = false;
            this.isEditing = false;
            this.editingEventId = null;
          },
          error: (err) => {
            console.error('Error actualizando evento:', err);
          }
        });
      } else {
        // Agregar nuevo evento
        this.calendarService.addEvent(this.newEvent).subscribe({
          next: () => {
            this.loadEvents();
            this.showEventForm = false;
          },
          error: (err) => {
            console.error('Error guardando evento:', err);
          }
        });
      }
    }
  }

  editEvent(event: any, e: Event) {
    e.stopPropagation();
    this.isEditing = true;
    this.editingEventId = event.id;
    this.newEvent = { ...event };
    this.showEventForm = true;
  }

  deleteEventById(event: any, e: Event) {
    e.stopPropagation();
    if (event.id) {
      this.calendarService.deleteEvent(event.id).subscribe(() => {
        this.loadEvents();
      });
    }
  }

  deleteEvent(index: number) {
    const id = this.events[index].id;
    if (id) {
      this.calendarService.deleteEvent(id).subscribe(() => {
        this.loadEvents();
      });
    }
  }
  getEventsForDate(date: string): CalendarEvent[] {
    return this.events.filter(e => e.date === date);
  }

  // Scroll y resaltado cruzado
  scrollToPending(date: string) {
    this.highlightedDate = date;
    setTimeout(() => {
      const row = document.getElementById('pending-' + date);
      if (row) {
        row.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 50);
  }
  highlightDate(date: string) {
    this.highlightedDate = date;
    // Opcional: podrías hacer scroll al calendario si lo deseas
  }

  // NUEVO: Tabla de pendientes (eventos futuros)
  get pendingEvents(): CalendarEvent[] {
    return this.events.slice().sort((a, b) => a.date.localeCompare(b.date));
  }

  // NUEVO: Cambiar modo de vista
  setViewMode(mode: 'month' | 'week') {
    this.viewMode = mode;
    if (mode === 'week') {
      this.selectedMonth = this.currentDate.getMonth();
      this.selectedYear = this.currentDate.getFullYear();
      this.selectedWeek = this.getCurrentWeekOfMonth();
    }
  }

  // NUEVO: Cambiar mes/semana
  onMonthChange(month: number) {
    this.selectedMonth = +month;
    this.selectedWeek = 0;
  }
  onYearChange(year: number) {
    this.selectedYear = +year;
    this.selectedWeek = 0;
  }
  onWeekChange(week: number) {
    this.selectedWeek = +week;
  }
}
