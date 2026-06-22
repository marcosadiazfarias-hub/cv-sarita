import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { CommonModule } from '@angular/common';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent, CommonModule],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should have the cv data loaded', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.cv).toBeDefined();
    expect(app.cv.nome).toBe('SARITA MACEDO DE OLIVEIRA');
  });

  it('should render the name in the header', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.cv-header h1')?.textContent).toContain('SARITA MACEDO DE OLIVEIRA');
  });

  it('should render the professional summary', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const summaryElement = compiled.querySelector('.cv-body .cv-section p');
    expect(summaryElement?.textContent).toContain('Profissional graduada em Ciências Contábeis');
  });

  it('should render all professional experiences', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const experienceElements = compiled.querySelectorAll('.experience-card');
    expect(experienceElements.length).toBe(app.cv.experiencias.length);
  });

  it('should render all skills', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const skillElements = compiled.querySelectorAll('.skills-list li');
    expect(skillElements.length).toBe(app.cv.competencias.length);
  });

  it('should display contact information correctly', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const contactInfo = compiled.querySelector('.contact-info')?.textContent;
    expect(contactInfo).toContain('Palhoça - SC');
    expect(contactInfo).toContain('(48) 98803-8545');
    expect(contactInfo).toContain('saritamacedo1988@gmail.com');
  });
});
