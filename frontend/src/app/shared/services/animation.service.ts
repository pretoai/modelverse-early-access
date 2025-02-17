import { Injectable } from '@angular/core';
import { AnimationTriggerMetadata, trigger, transition, style, animate, query, stagger } from '@angular/animations';

@Injectable({
  providedIn: 'root'
})
export class AnimationService {
  // Fade in/out animation
  fadeAnimation: AnimationTriggerMetadata = trigger('fade', [
    transition(':enter', [
      style({ opacity: 0 }),
      animate('300ms ease-out', style({ opacity: 1 }))
    ]),
    transition(':leave', [
      animate('200ms ease-in', style({ opacity: 0 }))
    ])
  ]);

  // Slide in/out animation
  slideAnimation: AnimationTriggerMetadata = trigger('slide', [
    transition(':enter', [
      style({ transform: 'translateY(20px)', opacity: 0 }),
      animate('400ms ease-out', style({ transform: 'translateY(0)', opacity: 1 }))
    ]),
    transition(':leave', [
      animate('300ms ease-in', style({ transform: 'translateY(20px)', opacity: 0 }))
    ])
  ]);

  // List stagger animation
  listAnimation: AnimationTriggerMetadata = trigger('listAnimation', [
    transition('* <=> *', [
      query(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        stagger('100ms', [
          animate('400ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
        ])
      ], { optional: true })
    ])
  ]);

  // Scale animation
  scaleAnimation: AnimationTriggerMetadata = trigger('scale', [
    transition(':enter', [
      style({ transform: 'scale(0.8)', opacity: 0 }),
      animate('400ms ease-out', style({ transform: 'scale(1)', opacity: 1 }))
    ]),
    transition(':leave', [
      animate('300ms ease-in', style({ transform: 'scale(0.8)', opacity: 0 }))
    ])
  ]);
}
