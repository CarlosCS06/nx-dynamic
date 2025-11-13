'use server'

import { db } from '@/lib/db'
import { revalidatePath } from 'next/cache'

// ======================================
// 🗄️ BASE DE DATOS
// ======================================

export async function nuevoClienteDB(formData) {
  const nombre = formData.get('nombre')
  const apellido1 = formData.get('apellido1')
  const apellido2 = formData.get('apellido2')
  const dni = formData.get('dni')
  const telefono = formData.get('telefono')

  const sql = 'INSERT INTO clientes (nombre, apellido1, apellido2, dni, telefono) VALUES (?, ?, ?, ?, ?)'
  await db.query(sql, [nombre, apellido1, apellido2, dni, telefono])
  revalidatePath('/clientes-db')
}

export async function editarClienteDB(formData) {
  const id = formData.get('id')
  const nombre = formData.get('nombre')
  const apellido1 = formData.get('apellido1')
  const apellido2 = formData.get('apellido2')
  const dni = formData.get('dni')
  const telefono = formData.get('telefono')

  const sql = 'UPDATE clientes SET nombre=?, apellido1=?, apellido2=?, dni=?, telefono=? WHERE id=?'
  await db.query(sql, [nombre, apellido1, apellido2, dni, telefono, id])
  revalidatePath('/clientes-db')
}

export async function eliminarClienteDB(formData) {
  const id = formData.get('id')
  await db.query('DELETE FROM clientes WHERE id=?', [id])
  revalidatePath('/clientes-db')
}

// ======================================
// 🌐 API (Puerto 3001, ruta /clientes)
// ======================================

export async function nuevoClienteAPI(formData) {
  const [nombre, apellido1, apellido2, dni, telefono] = formData.values()

  await fetch('http://localhost:3001/clientes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      nombre,
      apellido1,
      apellido2,
      dni,
      telefono,
      createdAt: new Date().toISOString(),
    }),
  })

  revalidatePath('/clientes-api')
}

export async function editarClienteAPI(formData) {
  const [id, nombre, apellido1, apellido2, dni, telefono] = formData.values()

  await fetch('http://localhost:3001/clientes/' + id, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      nombre,
      apellido1,
      apellido2,
      dni,
      telefono,
      updatedAt: new Date().toISOString(),
    }),
  })

  revalidatePath('/clientes-api')
}

export async function eliminarClienteAPI(formData) {
  const id = formData.get('id')
  await fetch('http://localhost:3001/clientes/'+ id, { method: 'DELETE' })
  revalidatePath('/clientes-api')
}
