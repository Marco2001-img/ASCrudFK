import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmplListarComponent } from './empl-listar.component';

describe('EmplListarComponent', () => {
  let component: EmplListarComponent;
  let fixture: ComponentFixture<EmplListarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmplListarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmplListarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
