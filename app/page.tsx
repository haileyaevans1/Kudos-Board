// app/page.tsx
import KudoCard from '../app/components/kudo-card';
import Composer from '../app/components/composer';
import { getKudos } from '@/lib/db'; // Hint: They need to use this
 
export default async function Home() {
  // TODO: Part 2 - Fetch real data from the database here
  const kudos = await getKudos();
  
  return (
    <section className="flex flex-col gap-6">
      {/* The Input Form */}
      <Composer />
 
      <div className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold text-slate-700">Recent Kudos</h2>
        
        {/* The Feed */}
        {kudos.map((kudo) => (
          <KudoCard 
            key={kudo.id} 
            id={kudo.id} 
            message={kudo.message} 
            author={kudo.author} 
          />
        ))}
        
        {/* Hint for students */}
        {kudos.length === 1 && (
          <div className="p-4 bg-yellow-50 text-yellow-800 rounded border border-yellow-200 text-sm">
            ⚠️ <strong>Instructor Note:</strong> Connect this page to <code>lib/db.ts</code> to see the real data!
          </div>
        )}
      </div>
    </section>
  );
}