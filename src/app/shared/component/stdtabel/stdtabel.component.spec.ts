import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StdtabelComponent } from './stdtabel.component';

describe('StdtabelComponent', () => {
  let component: StdtabelComponent;
  let fixture: ComponentFixture<StdtabelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StdtabelComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StdtabelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
