import { promises as fs } from 'fs';
import path from 'path';
import { Header } from '@/app/components/header';
import { AbstractList } from '@/app/components/abstract-list';
import type { Abstract, Author } from '@/app/lib/types';

function parseAuthors(authorStr: string, affiliationStr: string): Author[] {
  // This function is now simplified to handle the raw string, but the structure is kept for type consistency.
  // The card component will use the raw strings directly.
  return [{ name: authorStr, affiliation: affiliationStr }];
}


async function getAbstracts(): Promise<Abstract[]> {
  const jsonPath = path.join(process.cwd(), 'src', 'app', 'data', 'abstracts.json');
  const fileContents = await fs.readFile(jsonPath, 'utf8');
  const data = JSON.parse(fileContents);
  
  let idCounter = 1;

  return data.abstracts.map((item: any) => {
    // The author and affiliation strings are passed directly
    const authors: Author[] = [{ name: item.autores, affiliation: item.filiación }];
    
    return {
      id: item.id || `abstract-${idCounter++}`,
      title: item.título,
      authors: authors,
      content: item.texto,
      sessionName: item.Sesión,
      presentationType: item.Tipo,
      room: item.Sala,
      date: item.Día,
      time: item.Hora,
      keywords: item.keywords || []
    };
  });
}

export default async function Home() {
  const abstracts = await getAbstracts();

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 container mx-auto p-4 md:p-8">
        <AbstractList abstracts={abstracts} />
      </main>
      <footer className="py-6 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Congress Abstracts. All rights reserved.</p>
      </footer>
    </div>
  );
}
