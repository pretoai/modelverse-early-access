import { Component } from '@angular/core';
import { NzModalModule, NzModalRef } from 'ng-zorro-antd/modal';
import { WaitlistStore } from '../../store/waitlist.store';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzMessageModule } from 'ng-zorro-antd/message';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { WaitlistFormComponent } from '../waitlist-form/waitlist-form.component';
import { SuccessMessageComponent } from '../success-message/success-message.component';

@Component({
  selector: 'app-waitlist-modal',
  template: `
    <div class="p-6">
      <div class="text-center mb-8">
        <h3 class="text-2xl font-bold text-gray-900">Join the Waitlist</h3>
        <p class="mt-2 text-gray-600">
          Be among the first to experience Cascade's powerful ML deployment platform.
        </p>
      </div>

      <app-waitlist-form
        *ngIf="!(store.status$ | async)"
        (formSubmitted)="onFormSubmitted($event)">
      </app-waitlist-form>

      <app-success-message
        *ngIf="store.email$ | async"
        [email]="store.email$ | async">
      </app-success-message>

      <nz-spin *ngIf="store.isLoading$ | async" class="flex justify-center">
      </nz-spin>

      <div *ngIf="store.error$ | async" class="mt-4 text-red-600 text-center">
        {{ store.error$ | async }}
      </div>
    </div>
  `,
    imports: [
      CommonModule,
      ReactiveFormsModule,
      FormsModule,
      NzFormModule,
      NzInputModule,
      NzButtonModule,
      NzSelectModule,
      NzModalModule,
      NzMessageModule,
      NzSpinModule,
      WaitlistFormComponent,
      SuccessMessageComponent
    ],
  providers: [WaitlistStore]
})
export class WaitlistModalComponent {
  constructor(
    public store: WaitlistStore,
    private modalRef: NzModalRef
  ) {}

  onFormSubmitted(entry: { email: string; businessRole: string }): void {
    this.store.submitWaitlist(entry);
  }

  close(): void {
    this.modalRef.close();
  }
}
