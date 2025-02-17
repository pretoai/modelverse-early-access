import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzMessageModule } from 'ng-zorro-antd/message';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { NzResultModule } from 'ng-zorro-antd/result';

import { WaitlistModalComponent } from './components/waitlist-modal/waitlist-modal.component';
import { WaitlistFormComponent } from './components/waitlist-form/waitlist-form.component';
import { VerificationStatusComponent } from './components/verification-status/verification-status.component';
import { SuccessMessageComponent } from './components/success-message/success-message.component';

@NgModule({
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule.forChild([
      {
        path: 'verify',
        component: VerificationStatusComponent
      }
    ]),
    NzFormModule,
    NzInputModule,
    NzButtonModule,
    NzSelectModule,
    NzModalModule,
    NzMessageModule,
    NzSpinModule,
    NzResultModule,
    WaitlistModalComponent,
    WaitlistFormComponent,
    VerificationStatusComponent,
    SuccessMessageComponent
  ],
  exports: [
    WaitlistModalComponent,
    WaitlistFormComponent,
    VerificationStatusComponent,
    SuccessMessageComponent
  ]
})
export class WaitlistModule { }
