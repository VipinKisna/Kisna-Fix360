import { Component, OnInit } from '@angular/core';
import { KisnaLoaderService } from './core/services/kisna-loader.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  isLoading: boolean = false;
  constructor(private loaderService: KisnaLoaderService) { }

  ngOnInit() {
    // Subscribe to the loading status from the service
    this.loaderService.loading$.subscribe((loading) => {
      this.isLoading = loading;
    });
  }
}
