import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Gratis } from './gratis';

describe('Gratis', () => {
  let component: Gratis;
  let fixture: ComponentFixture<Gratis>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Gratis]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Gratis);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
