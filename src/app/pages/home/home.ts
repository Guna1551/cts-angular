import { Component, AfterViewInit } from '@angular/core';
declare var $: any;
import { WOW } from 'wowjs/dist/wow';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home implements AfterViewInit {
  ngAfterViewInit(): void {
    new WOW().init();

    ($('.testimonial-carousel') as any).owlCarousel({
      autoplay: true,
      smartSpeed: 1000,
      items: 1,
      dots: true,
      loop: true,
      nav: false
    });
  }
}
