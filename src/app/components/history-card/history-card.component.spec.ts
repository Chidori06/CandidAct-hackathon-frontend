
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HistoryCardComponent } from './history-card.component';
import { Application } from '../../types/application';

describe('HistoryCardComponent', () => {
  let component: HistoryCardComponent;
  let fixture: ComponentFixture<HistoryCardComponent>;

  const mockApplication: Application = {
    id: 1,
    label: 'Candidature test',
    applyDate: '2026-11-29',
    description: 'Candidature de test',
    company: {
      id: 1,
      name: 'Entreprise Test',
      city: 'Clermont-Ferrand'
    },
    offer: null,
    applicationMethod: 'Email',
    status: 'En attente',
    reminders: [],
    applicationsStatus: []
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HistoryCardComponent],
      providers: [provideHttpClient()]
    }).compileComponents();

    fixture = TestBed.createComponent(HistoryCardComponent);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('application', mockApplication);

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
