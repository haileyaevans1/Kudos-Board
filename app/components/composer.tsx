// app/components/composer.tsx
'use client'; 
// We mark this as client initially so standard event handlers work, 
// but for Server Actions, we might change how this works!
import { addKudos } from '@/app/actions';

export default function Composer() {
  return (
    <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-100">
      {/* TODO: Part 3 (Group A) - Convert this to use a Server Action */}
      <form action={addKudos} className="flex flex-col gap-3">
        <label htmlFor="message" className="sr-only">Message</label>
        <textarea
          name="message"
          id="message"
          rows={2}
          placeholder="Type a nice message..."
          className="w-full p-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none"
          required
        />
        <div className="flex justify-end">
          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-6 rounded-lg transition-colors"
          >
            Post Kudo
          </button>
        </div>
      </form>
    </div>
  );
}