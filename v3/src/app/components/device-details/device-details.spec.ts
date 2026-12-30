import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DeviceDetails } from './device-details';

describe('DeviceDetails', () => {
  let component: DeviceDetails;
  let fixture: ComponentFixture<DeviceDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeviceDetails],
    }).compileComponents();

    fixture = TestBed.createComponent(DeviceDetails);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('device', {
      hostname: 'test-server',
      ip: '192.0.2.100',
      mac: '02:00:00:00:00:01',
      id: crypto.randomUUID(),
    });
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
