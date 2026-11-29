
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { InformationsCardComponent } from './informations-card.component';
import { Application } from '../../types/application';

describe('InformationsCardComponent', () => {
  let component: InformationsCardComponent;
  let fixture: ComponentFixture<InformationsCardComponent>;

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
      imports: [InformationsCardComponent],
      providers: [provideHttpClient()]
    }).compileComponents();

    fixture = TestBed.createComponent(InformationsCardComponent);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('application', mockApplication);

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
