
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { OfferCardComponent } from './offer-card.component';
import { Application } from '../../types/application';

describe('OfferCardComponent', () => {
  let component: OfferCardComponent;
  let fixture: ComponentFixture<OfferCardComponent>;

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
    offer: {
      id: 1,
      jobTitle: 'Développeur Angular',
      description: 'Développement Angular',
      contractType: 'CDI',
      publicationDate: '2026-11-01',
      expirationDate: null
    },
    applicationMethod: 'Email',
    status: 'En attente',
    reminders: [],
    applicationsStatus: []
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OfferCardComponent],
      providers: [provideHttpClient()]
    }).compileComponents();

    fixture = TestBed.createComponent(OfferCardComponent);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('application', mockApplication);

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
