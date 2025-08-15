import { TestBed } from '@angular/core/testing';

import { ServiceEmWSService } from './service-em-ws.service';

describe('ServiceEmWSService', () => {
  let service: ServiceEmWSService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServiceEmWSService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
