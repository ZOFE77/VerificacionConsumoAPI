import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponenteAComponent } from './componente-a.component';
import { ApiService } from '../../services/api.service';

describe('ComponenteAComponent', () => {
  let component: ComponenteAComponent;
  let fixture: ComponentFixture<ComponenteAComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [ComponenteAComponent],
      providers: [ApiService]
    });
    fixture = TestBed.createComponent(ComponenteAComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should fetch data on init', () => {
    expect(component.datos).toBeDefined();
  });
});
