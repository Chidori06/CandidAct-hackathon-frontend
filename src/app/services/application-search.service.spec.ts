import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';

import { ApplicationSearchService } from './application-search.service';

describe('ApplicationSearchService', () => {
  let service: ApplicationSearchService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient()]
    });

    service = TestBed.inject(ApplicationSearchService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
