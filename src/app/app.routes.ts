import { Routes } from '@angular/router'

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'prompts',
    pathMatch: 'full',
  },
  {
    path: 'prompts/create',
    loadComponent: () =>
      import('./prompts/prompt-form/prompt-form').then(
        (m) => m.PromptForm
      ),
  },
  {
    path: 'prompts',
    loadComponent: () =>
      import('./prompts/prompt-list/prompt-list').then(
        (m) => m.PromptList
      ),
  },
]