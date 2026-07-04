import { Component } from '@angular/core';

@Component({
  selector: 'app-development',
  templateUrl: './development.component.html',
  styleUrls: ['./development.component.scss']
})
export class DevelopmentComponent {
  cards = [
  {
    image: 'assets/images/development.webp',
    header: 'Customised Development',
    title: 'Tailor-made solutions for your business',
    description: 'Can’t find a ready-made solution that fits? We can custom build mobile & web applications to suit your business needs. '
  },
  {
    image: 'assets/images/api.webp',
    header: 'Integration & API Management ',
    title: 'Achieve digital transformation via an API management ecosystem',
    description: 'Venture into the mobile space with our mobility services. From mobile-first websites to mobile apps, we’re ready to help you develop a mobile solution that works.'
  },
  {
    image: 'assets/images/cloud.webp',
    header: 'Cloud-native Development',
    title: 'Enhance your business in a cloud-native environment',
    description: 'Improve business agility, velocity and flexibility through the cloud – we are here to guide you through the entire process.'
  },
  {
    image: 'assets/images/mobile.webp',
    header: 'Mobile Development',
    title: 'Become an anywhere business',
    description: 'From mobile-first websites to mobile apps, we’re ready to help you develop a mobile solution that works.'
  },
  {
    image: 'assets/images/modernisation.webp',
    header: 'Application Modernisation',
    title: 'Breathing new life into old technology',
    description: 'Give legacy or aging systems a new lease on life. We can help you modernise them to better serve your business needs.'
  }
];

}
