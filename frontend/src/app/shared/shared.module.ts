import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

// Components
import { LoadingStateComponent } from './components/loading-state/loading-state.component';
import { ErrorBoundaryComponent } from './components/error-boundary/error-boundary.component';

// Ng-Zorro Modules
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzMessageModule } from 'ng-zorro-antd/message';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { NzCarouselModule } from 'ng-zorro-antd/carousel';

// Services
import { AnimationService } from './services/animation.service';

const SHARED_MODULES = [
  CommonModule,
  RouterModule,
  ReactiveFormsModule,
  BrowserAnimationsModule,
  NzButtonModule,
  NzFormModule,
  NzInputModule,
  NzSelectModule,
  NzModalModule,
  NzMessageModule,
  NzSpinModule,
  NzCarouselModule
];

const SHARED_COMPONENTS = [
  LoadingStateComponent,
  ErrorBoundaryComponent
];

@NgModule({
  imports: [...SHARED_MODULES, ...SHARED_COMPONENTS],
  exports: [...SHARED_MODULES, ...SHARED_COMPONENTS],
  providers: [AnimationService]
})
export class SharedModule { }
