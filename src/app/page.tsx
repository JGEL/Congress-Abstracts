import { promises as fs } from 'fs';
import path from 'path';
import { Header } from '@/app/components/header';
import { AbstractList } from '@/app/components/abstract-list';
import type { Abstract } from '@/app/lib/types';

// In a real app, you would fetch this from a database or an API.
async function getAbstracts(): Promise<Abstract[]> {
  const jsonPath = path.join(process.cwd(), 'src', 'app', 'data', 'abstracts.json');
  const fileContents = await fs.readFile(jsonPath, 'utf8');
  const data = JSON.parse(fileContents);
  return data.abstracts;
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
