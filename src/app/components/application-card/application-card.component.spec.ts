import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { ApplicationCardComponent } from './application-card.component';
import { Application } from '../../types/application';

describe('ApplicationCardComponent', () => {
  let component: ApplicationCardComponent;
  let fixture: ComponentFixture<ApplicationCardComponent>;

  const mockApplication: Application = {
    id: 1,
    label: 'Candidature développeur Angular',
    applyDate: '2026-11-29',
    description: 'Candidature de test',
    company: {
      id: 1,
      name: 'Entreprise Test',
      city: 'Clermont-Ferrand'
    },
    offer: {
      id: 1,
      jobTitle: 'Développeur Angular',
      description: 'Développement d applications Angular',
      contractType: 'CDI',
      publicationDate: '2026-11-01',
      expirationDate: null,
      url: null
    },
    applicationMethod: 'Email',
    status: 'En attente',
    reminders: [],
    applicationsStatus: []
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApplicationCardComponent],
      providers: [provideHttpClient()]
    })
      .compileComponents();

    fixture = TestBed.createComponent(ApplicationCardComponent);
    fixture.componentRef.setInput('application', mockApplication);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
