// app/components/kudo-card.tsx
// TODO: Part 3 - This might need to become a Client Component if you add interactivity directly here, 
// OR keep it a Server Component and pass a server action to a form inside.
import { removeKudos } from '@/app/actions';

export default function KudoCard({ 
  id, 
  message, 
  author,
}: { 
    id: string;
    message: string; 
    author: string;
  }) {
    return (
      <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-100 flex justify-between items-start group hover:border-indigo-200 transition-colors">
        <div>
        <p className="text-lg text-slate-800 mb-2">
          &quot;{message}&quot;
        </p>          
        <p className="text-sm text-slate-400 font-medium">- {author}</p>
        </div>
        
        {/* TODO: Part 3 (Group B) - Add Delete Functionality here */}
        <form action={removeKudos.bind(null, id)}>
          <button
            type="submit"
            className="text-slate-300 hover:text-red-500 opacity-0 group-hover: opacity-100 transition-opacity"
            aria-label="Delete Kudo"
          >
            x
          </button>
        </form>
      </div>
    );
  }