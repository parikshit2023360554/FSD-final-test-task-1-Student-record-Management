const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const getAllStudents = require('./routes/getAllStudents')
const createStudent = require('./routes/createStudent')
const getStudentById = require('./routes/getStudentById')

app.use('/students', getAllStudents)
app.use('/students', createStudent)
app.use('/students', getStudentById)

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});