import { TestBed } from '@angular/core/testing';

import { RemediesProviderService } from './remedies-provider.service';

describe('RemediesProviderService', () => {
  let service: RemediesProviderService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RemediesProviderService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
