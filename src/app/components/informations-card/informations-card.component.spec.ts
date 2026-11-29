import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { InformationsCardComponent } from './informations-card.component';

describe('InformationsCardComponent', () => {
  let component: InformationsCardComponent;
  let fixture: ComponentFixture<InformationsCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InformationsCardComponent],
      providers: [provideHttpClient()]
    })
      .compileComponents();

    fixture = TestBed.createComponent(InformationsCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
