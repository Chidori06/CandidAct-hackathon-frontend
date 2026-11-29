import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { ApplicationMethodService } from './application-method.service';

describe('ApplicationMethodService', () => {
  let service: ApplicationMethodService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient()]
    });

    service = TestBed.inject(ApplicationMethodService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
