import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DatagridComponent } from './datagrid';
import { WebService } from '../services/web-service';
import { of } from 'rxjs';

describe('DatagridComponent', () => {
  let component: DatagridComponent;
  let fixture: ComponentFixture<DatagridComponent>;
  let mockWebService: jasmine.SpyObj<WebService>;

  beforeEach(async () => {
    // Create mock WebService
    mockWebService = jasmine.createSpyObj('WebService', ['getBusinesses']);
    mockWebService.getBusinesses.and.returnValue(of([]));

    await TestBed.configureTestingModule({
      imports: [DatagridComponent],
      providers: [
        { provide: WebService, useValue: mockWebService }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DatagridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load businesses on init', () => {
    expect(mockWebService.getBusinesses).toHaveBeenCalled();
  });
});