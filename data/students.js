let students = [{ id: 1, name: 'Amit', marks: 85 }]

function getAll() {
  return students
}

function add(name, marks) {
  const id = students.length ? Math.max(...students.map(s => s.id)) + 1 : 1
  const student = { id, name, marks }
  students.push(student)
  return student
}

function findById(id) {
  return students.find(s => s.id === id) || null
}

module.exports = { getAll, add, findById }