import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { Field, FieldState } from '@angular/forms/signals';

@Component({
  selector: 'app-field-error',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (field().touched()) {
      @for (error of field().errors(); track error.kind) {
        <div class="mt-1 text-sm text-red-600">{{ error.message }}</div>
      }
    }
  `,
})
export class FieldErrorComponent {
  field = input.required<FieldState<any, any>>();
}
