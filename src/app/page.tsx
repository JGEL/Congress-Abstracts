import { promises as fs } from 'fs';
import path from 'path';
import { Header } from '@/app/components/header';
import { AbstractList } from '@/app/components/abstract-list';
import type { Abstract, Author } from '@/app/lib/types';

function parseAuthors(authorStr: string, affiliationStr: string): Author[] {
  const authorNames = authorStr.split(/, | y | e |;| y/g).map(name => name.replace(/\d+|\*|\+/g, '').trim()).filter(Boolean);
  const affiliations = affiliationStr.split(/\|/g).map(aff => aff.trim());

  let currentAffiliationIndex = -1;
  const affiliationMap: Record<string, string> = {};

  const cleanedAffiliations = affiliations.map(aff => {
      const match = aff.match(/^(\d+)\s*(.*)/);
      if (match) {
          const num = parseInt(match[1], 10);
          if (num > currentAffiliationIndex) {
              currentAffiliationIndex = num;
          }
          affiliationMap[currentAffiliationIndex] = match[2].trim();
          return match[2].trim();
      }
      return aff;
  });

  if (Object.keys(affiliationMap).length === 0 && cleanedAffiliations.length > 0) {
      // If no numbered affiliations, assume all authors have the same one or they are listed in order
      if (cleanedAffiliations.length === 1) {
          return authorNames.map(name => ({ name, affiliation: cleanedAffiliations[0] }));
      }
      if (cleanedAffiliations.length === authorNames.length) {
         return authorNames.map((name, index) => ({ name, affiliation: cleanedAffiliations[index] }));
      }
  }
  
  if (Object.keys(affiliationMap).length > 0) {
      let authorIndex = 0;
      return authorNames.map(name => {
          let affiliation = affiliationMap[authorIndex + 1] || cleanedAffiliations[authorIndex] || cleanedAffiliations[0] || '';
          authorIndex++;
          return { name, affiliation };
      });
  }
  
  // Fallback for single affiliation
  if(affiliations.length === 1) {
    return authorNames.map(name => ({ name, affiliation: affiliations[0] }));
  }

  return authorNames.map(name => ({ name, affiliation: affiliationStr }));
}


async function getAbstracts(): Promise<Abstract[]> {
  const jsonPath = path.join(process.cwd(), 'src', 'app', 'data', 'abstracts.json');
  const fileContents = await fs.readFile(jsonPath, 'utf8');
  const data = JSON.parse(fileContents);
  
  // A simple way to generate unique IDs
  let idCounter = 1;

  return data.abstracts.map((item: any) => {
    const authors = parseAuthors(item.autores, item.filiación);
    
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

    