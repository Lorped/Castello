import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { OggettiService } from '../services/oggetti.service';

import { ListscanComponent } from './listscan.component';

describe('ListscanComponent', () => {
  let component: ListscanComponent;
  let fixture: ComponentFixture<ListscanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListscanComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListscanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('reloads on channel messages and closes the channel on destruction', async () => {
    fixture.destroy();
    const OriginalBroadcastChannel = window.BroadcastChannel;
    let channel: BroadcastChannel | undefined;
    vi.spyOn(window, 'BroadcastChannel').mockImplementation(function(name) {
      channel = new OriginalBroadcastChannel(name);
      return channel;
    });
    const load = vi.spyOn(TestBed.inject(OggettiService), 'listscan').mockReturnValue(of({
      scan: [], paired: [], risposte: [], enigmi: [],
    }));

    const secondFixture = TestBed.createComponent(ListscanComponent);
    secondFixture.detectChanges();
    expect(channel).toBeDefined();
    const close = vi.spyOn(channel!, 'close');
    const sender = new OriginalBroadcastChannel('my-channel2');
    sender.postMessage('update');
    await vi.waitFor(() => expect(load).toHaveBeenCalledTimes(2));
    sender.close();

    secondFixture.destroy();
    expect(close).toHaveBeenCalledOnce();
    vi.restoreAllMocks();
  });
});
