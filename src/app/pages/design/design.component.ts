import { Component } from '@angular/core';

@Component({
  selector: 'app-design',
  templateUrl: './design.component.html',
  styleUrls: ['./design.component.scss']
})
export class DesignComponent {
  cards = [
  {
    image: 'assets/images/user-experience.webp',
    header: 'User Experience',
    title: 'Intuitive digital experiences to elevate your business',
    description: 'Through good UX design, we can help you capture and retain the trust, business and loyalty of key customer groups.'
  },
  {
    image: 'assets/images/user-interface.webp',
    header: 'User Interface',
    title: 'Deliver memorable brand experiences using human-centred design',
    description: 'We meld innovation and technology with content and design best practices to translate your business goals into experiences that are meaningful to customers.'
  },
  {
    image: 'assets/images/cloud-marketing.webp',
    header: 'Cloud Marketing',
    title: 'Leverage cloud applications for digital marketing efficacy',
    description: 'Through social media and cloud marketing, we help create impactful digital campaigns and experiences that are bound to captivate audiences.'
  }
];
}
