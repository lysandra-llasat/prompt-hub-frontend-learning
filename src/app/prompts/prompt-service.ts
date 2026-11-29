import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { prompt } from './prompt.model';
import {environment } from '../../environments/environment';


@Injectable({
  providedIn: 'root',
})
export class PromptService {
  httpClient = inject(HttpClient)
  baseUrl = environment.apiUrl + 'prompts'

getPrompts(){
  return this.httpClient.get<prompt[]>(this.baseUrl)
  }

  createPrompt(prompt:{title: string, content:string, categoryId: number} ){
    return this.httpClient.post<prompt>(this.baseUrl, prompt)
  }
  
}