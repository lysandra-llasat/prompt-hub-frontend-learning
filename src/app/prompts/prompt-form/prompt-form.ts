import { Component, inject } from '@angular/core'
import { Textarea } from 'primeng/textarea';
import { Card } from 'primeng/card';
import { InputText } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { toSignal} from  '@angular/core/rxjs-interop'
import { CategoryService } from '../category-service';
import { PromptService } from '../prompt-service';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { FormGroup } from "@angular/forms";
import { ButtonModule } from 'primeng/button';
import { Router } from '@angular/router';

@Component({
  selector: 'app-prompt-form',
  imports: [ ButtonModule, Card, InputText, Textarea,SelectModule, ReactiveFormsModule],
  templateUrl: './prompt-form.html',
  styleUrl: './prompt-form.scss',
})
export class PromptForm {
router = inject(Router)
promptService = inject(PromptService)
categoryService = inject(CategoryService)

categories = toSignal(this.categoryService.getCategories())

form = new FormGroup({
  title: new FormControl('', {nonNullable: true}),
  content:new FormControl('', {nonNullable: true}),
  categoryId: new FormControl(-1, {nonNullable: true})
})

submit(){
  console.log(this.form.value);
  const promt = this.form.getRawValue()
  this.promptService.createPrompt(promt).subscribe(() => {
    this.router.navigate(['/'])
  } )
  
}
}
