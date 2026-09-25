import { Lightbulb, Mail, Users } from 'lucide-react';

export const projectSteps = [
  {
    number: '1',
    title: 'Request Your Account',
    description:
      'Email our Digital Humanities coordinator to schedule a consultation and request your Omeka account.',
    icon: Mail,
    action: 'Request an Account now',
    link: 'https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=WluzxdUWFESO4XvecFQ_G3yAPeGrCAxBuG45UiHdA6ZUMVI5QTVBQlI3WkpSTDdZT0ZFUDNSRExCWC4u&r23e1b3fc0d104c78b6de275b04945531=%22I%20need%20account%20approval%22',
  },
  {
    number: '2',
    title: 'Meet & Plan',
    description:
      "Discuss your project goals, timeline, and resources. We'll help you plan your digital humanities project from start to finish.",
    icon: Users,
    action: 'Learn More',
  },
  {
    number: '3',
    title: 'Start Creating',
    description:
      'Once your account is approved, access the Omeka platform and begin building your digital collection or exhibit.',
    icon: Lightbulb,
    action: 'View our tools',
    link: '#tools-we-use-section',
  },
];
