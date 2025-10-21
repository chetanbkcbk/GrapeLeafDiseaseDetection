import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CuresContainerComponent } from './cures-container.component';

describe('CuresContainerComponent', () => {
  let component: CuresContainerComponent;
  let fixture: ComponentFixture<CuresContainerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CuresContainerComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CuresContainerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
