'use server';

import { addKudo, deleteKudo } from '@/lib/db';
import { revalidatePath } from 'next/cache';

export async function addKudos(formData: FormData) {
  const message = formData.get('message') as string;

  if (!message) return;

  await addKudo(message);
  revalidatePath('/');
}

export async function removeKudos(id: string) {
  await deleteKudo(id);
  revalidatePath('/');
}
