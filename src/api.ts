import type { Transaction } from './types'

// true = pakai data palsu. Ubah ke false kalau backend sudah jadi.
const USE_MOCK = true

let mock: Transaction[] = [
  { id: 1, title: 'Uang saku', amount: 500000, type: 'income' },
  { id: 2, title: 'Makan siang', amount: 15000, type: 'expense' },
]
let nextId = 3

type NewTransaction = { title: string; amount: number; type: 'income' | 'expense' }

export async function getTransactions(): Promise<Transaction[]> {
  if (USE_MOCK) return [...mock].reverse()
  const res = await fetch('/api/transactions')
  return res.json()
}

export async function addTransaction(data: NewTransaction) {
  if (USE_MOCK) {
    mock.push({ id: nextId++, ...data })
    return
  }
  await fetch('/api/transactions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
}

export async function deleteTransaction(id: number) {
  if (USE_MOCK) {
    mock = mock.filter((t) => t.id !== id)
    return
  }
  await fetch(`/api/transactions/${id}`, { method: 'DELETE' })
}

export async function registerUser(data: {
  name: string
  email: string
  password: string
}): Promise<{ ok: boolean; error?: string }> {
  if (USE_MOCK) return { ok: true }
  const res = await fetch('/api/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (res.ok) return { ok: true }
  const body = await res.json().catch(() => ({}))
  return { ok: false, error: body.error ?? 'Registrasi gagal' }
}