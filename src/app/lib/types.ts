export interface Author {
  name: string;
  affiliation: string;
}

export interface Abstract {
  id: string;
  title: string;
  authors: Author[];
  keywords: string[];
  presentationType: 'Virtual' | 'Presencial';
  date: string;
  time: string;
  room: string;
  sessionName: string;
  content: string;
}
