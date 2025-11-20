import React, { useEffect, useState } from 'react'

function App() {
  const [students, setStudents] = useState([])
  const [name, setName] = useState('')
  const [marks, setMarks] = useState('')
  const [queryId, setQueryId] = useState('')
  const [found, setFound] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const api = 'http://localhost:3000/students'

  const loadStudents = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch(api)
      const data = await res.json()
      setStudents(data)
    } catch (e) {
      setError('Failed to load students')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadStudents()
  }, [])

  const addStudent = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await fetch(api, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, marks: Number(marks) })
      })
      if (!res.ok) throw new Error('Bad Request')
      const created = await res.json()
      setStudents(prev => [...prev, created])
      setName('')
      setMarks('')
    } catch (e) {
      setError('Failed to add student')
    } finally {
      setLoading(false)
    }
  }

  const findById = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    setFound(null)
    try {
      const res = await fetch(`${api}/${queryId}`)
      if (res.status === 404) {
        setFound(null)
      } else {
        const data = await res.json()
        setFound(data)
      }
    } catch (e) {
      setError('Failed to fetch student')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', maxWidth: 800, margin: '20px auto', padding: 16 }}>
      <h1>Student Record Manager</h1>
      <section>
        <h2>All Students</h2>
        {loading && <div>Loading...</div>}
        {error && <div style={{ color: 'red' }}>{error}</div>}
        <ul>
          {students.map(s => (
            <li key={s.id}>{s.id}. {s.name} - {s.marks}</li>
          ))}
        </ul>
        <button onClick={loadStudents}>Refresh</button>
      </section>

      <section style={{ marginTop: 24 }}>
        <h2>Add Student</h2>
        <form onSubmit={addStudent}>
          <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
          <input placeholder="Marks" type="number" value={marks} onChange={e => setMarks(e.target.value)} />
          <button type="submit">Add</button>
        </form>
      </section>

      <section style={{ marginTop: 24 }}>
        <h2>Find By ID</h2>
        <form onSubmit={findById}>
          <input placeholder="ID" type="number" value={queryId} onChange={e => setQueryId(e.target.value)} />
          <button type="submit">Find</button>
        </form>
        {found && (
          <div style={{ marginTop: 8 }}>
            <div>{found.id}. {found.name} - {found.marks}</div>
          </div>
        )}
      </section>
    </div>
  )
}

export default App