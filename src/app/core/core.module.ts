import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { KisnaLoaderComponent } from './component/kisna-loader.component';

@NgModule({
  declarations: [KisnaLoaderComponent],
  imports: [
    CommonModule
  ],
  exports:[KisnaLoaderComponent]
})
export class CoreModule { }
