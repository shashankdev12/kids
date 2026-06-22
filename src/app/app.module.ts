import { NgModule, APP_INITIALIZER } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomePageComponent } from './home-page/home-page.component';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { MathematicsComponent } from './mathematics/mathematics.component';
import { KidsNumbersComponent } from './mathematics/kids-numbers/kids-numbers.component';
import { NumberSpellingComponent } from './mathematics/kids-numbers/number-spelling/number-spelling.component';
import { NumberCountComponent } from './mathematics/kids-numbers/number-count/number-count.component';
import { RouterModule } from '@angular/router';
import { TraceNumberComponent } from './mathematics/kids-numbers/trace-number/trace-number.component';
import { NumberCalComponent } from './mathematics/kids-numbers/number-cal/number-cal.component';
import { NumberAddComponent } from './mathematics/kids-numbers/number-cal/number-add/number-add.component';
import { NumberSubComponent } from './mathematics/kids-numbers/number-cal/number-sub/number-sub.component';
import { EnglishLangComponent } from './english-lang/english-lang.component';
import { AlphabetsComponent } from './english-lang/alphabets/alphabets.component';
import { GeneralAwarenessComponent } from './general-awareness/general-awareness.component';
import { ColorComponent } from './general-awareness/color/color.component';
import { FruitsComponent } from './general-awareness/fruits/fruits.component';
import { FamilyComponent } from './general-awareness/family/family.component';
import { PaintingComponent } from './general-awareness/painting/painting.component';
import { WorksheetComponent } from './mathematics/worksheet/worksheet.component';
import { ShapesComponent } from './mathematics/shapes/shapes.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { NumberCountDashboardComponent } from './mathematics/kids-numbers/number-count-dashboard/number-count-dashboard.component';
import { ShapeQuestionsComponent } from './mathematics/shape-questions/shape-questions.component';
import { QuizInteractiveComponent } from './quiz-interactive/quiz-interactive.component';
//import { AlertModule } from 'ngx-bootstrap';
//import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { DragDropModule } from '@angular/cdk/drag-drop';


export function loadCrucialData() {
  return function() {
    // or use UserService
    return delay(3000);
  }
}

export function delay(delay: number) {
  return function() {
    return new Promise(function(resolve) {
        setTimeout(resolve, delay);
    });
  }
}


@NgModule({
  declarations: [
    AppComponent,
    HomePageComponent,
    PageNotFoundComponent,
    MathematicsComponent,
    KidsNumbersComponent,
    NumberSpellingComponent,
    NumberCountComponent,
    TraceNumberComponent,
    NumberCalComponent,
    NumberAddComponent,
    NumberSubComponent,
    EnglishLangComponent,
    AlphabetsComponent,
    GeneralAwarenessComponent,
    ColorComponent,
    FruitsComponent,
    FamilyComponent,
    PaintingComponent,
    WorksheetComponent,
    ShapesComponent,
    DashboardComponent,
    NumberCountDashboardComponent,
    ShapeQuestionsComponent,
    QuizInteractiveComponent
  ],
  imports: [
    DragDropModule,
    FormsModule,
    //AlertModule.forRoot(),
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    RouterModule.forRoot([
      {path: '', component: DashboardComponent},
      {path: 'number-count', component: NumberCountComponent},
      {path: 'home-page', component: HomePageComponent},
      {path: 'mathematics', component: MathematicsComponent},
      {path: 'kids-number', component: KidsNumbersComponent},
      {path: 'number-spelling', component: NumberSpellingComponent},
      {path: 'number-count', component: NumberCountComponent},
      {path: 'trace-number', component: TraceNumberComponent},
      {path:'number-cal',component:NumberCalComponent},
      {path:'number-add',component:NumberAddComponent},
      {path:'number-sub',component:NumberSubComponent},
      {path:'english-lang',component:EnglishLangComponent},
      {path:'alphabets',component:AlphabetsComponent},
      {path:'general-awareness',component:GeneralAwarenessComponent},
      {path:'color',component:ColorComponent},
      {path:'fruits',component:FruitsComponent},
      {path:'family',component:FamilyComponent},
      {path:'painting',component:PaintingComponent},
      {path:'shape',component:ShapesComponent},
      {path:'dashboard',component:DashboardComponent},
      {path:'number-dashboard',component:NumberCountDashboardComponent},
      {path:'shape-questions',component:ShapeQuestionsComponent},
      {path:'quiz-interactive',component:QuizInteractiveComponent}
      
      
      
      
    ])
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
