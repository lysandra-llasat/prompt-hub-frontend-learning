import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { PromptCard } from '../prompt-card/prompt-card';
import { PromptService } from '../prompt-service';

@Component({
  selector: 'app-prompt-list',
  imports: [PromptCard, AsyncPipe],
  templateUrl: './prompt-list.html',
  styleUrl: './prompt-list.scss',
})
export class PromptList {

  private readonly promptService = inject(PromptService);

  prompts$ = this.promptService.getPrompts();

}