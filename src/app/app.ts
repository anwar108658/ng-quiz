import { Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import {DrawerModule} from 'primeng/drawer';
import { InputTextModule } from 'primeng/inputtext';
import { Toast } from 'primeng/toast';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule,DrawerModule,ButtonModule,InputTextModule,Toast],
  templateUrl: './app.html',
  providers:[MessageService],
  styleUrl: './app.css'
})
export class App {
  constructor(private messageService:MessageService){}

  ngOnInit(){
    this.generateRandomQ()
  }
  drawer:boolean = true;
  name = new FormControl('',[Validators.required]);
  isGetResult:boolean = false
  QuizQuestion:any;

  // Quiz Question Array
   Quiz = [
  {
    id:1,
    quest: "What is the Milky Way?",
    ans: ["A. A comet", "B. A galaxy", "C. A nebula"],
    correct: 1
  },
  {
    id:2,
    quest: "Which planet is called the Red Planet?",
    ans: ["A. Venus", "B. Mars", "C. Saturn"],
    correct: 1
  },
  {
    id:3,
    quest: "What is a black hole?",
    ans: [
      "A. A giant asteroid",
      "B. A star that collapsed under its own gravity",
      "C. A frozen planet"
    ],
    correct: 1
  },
  {
    id:4,
    quest: "What do stars mainly use as fuel?",
    ans: ["A. Hydrogen", "B. Oxygen", "C. Nitrogen"],
    correct: 0
  },
  {
    id:5,
    quest: "What is the Sun?",
    ans: ["A. A planet", "B. A star", "C. A comet"],
    correct: 1
  }
];
num = this.Quiz.length
  // error message
  showError() {
    this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Please Enter Your Name' });
  }

  // start Game
  startQuizfunc(){
    if (this.name.valid) {
      this.drawer=false
    }else{
      this.showError()
    }
  }


// Quiz mutated Array
mutatedQuiz: any[] = []

// generate Random Question 

generateRandomQ(){
  // console.log(this.Quiz.length)
  const gNum = Math.floor(Math.random()*this.Quiz.length)
  const q = this.Quiz[gNum]
  this.Quiz = this.Quiz.filter(i => i.id != q.id)
  this.QuizQuestion = q
  // console.log(gNum,this.Quiz,q,this.QuizQuestion)
}



getAns(obj:object,str:number){
  if (this.mutatedQuiz.length === this.num) {
    return
  }
  console.log(this.mutatedQuiz,str)
  let newObj = {...obj,userAns:str}
  this.mutatedQuiz.push(newObj)
}

getResult(){
  this.isGetResult = true
}


  protected readonly title = signal('quiz-app');
}
