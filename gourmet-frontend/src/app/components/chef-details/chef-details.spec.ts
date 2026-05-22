import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChefDetails } from './chef-details';

describe('ChefDetails', () => {
  let component: ChefDetails;
  let fixture: ComponentFixture<ChefDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChefDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChefDetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
