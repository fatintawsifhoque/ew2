(function () {
    let students = JSON.parse(localStorage.getItem('students')) || [];
    let nextId = students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1;

    const form = document.getElementById('studentForm');
    const studentList = document.getElementById('studentList');
    const studentIdInput = document.getElementById('studentId');
    const submitBtn = document.getElementById('submitBtn');

    // Render students
    function renderStudents() {
      studentList.innerHTML = '';
      students.forEach(student => {
        const row = document.createElement('tr');

        row.innerHTML = `
          <td>${student.name}</td>
          <td>${student.age}</td>
          <td>${student.grade}</td>
          <td class="actions">
            <button class="edit-btn" onclick="editStudent(${student.id})">Edit</button>
            <button class="delete-btn" onclick="deleteStudent(${student.id})">Delete</button>
          </td>
        `;
        studentList.appendChild(row);
      });

      localStorage.setItem('students', JSON.stringify(students));
    }

    // Add or Update student
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const age = parseInt(document.getElementById('age').value);
      const grade = document.getElementById('grade').value.trim();
      const id = studentIdInput.value ? parseInt(studentIdInput.value) : null;

      if (id) {
        // Update
        const index = students.findIndex(s => s.id === id);
        if (index !== -1) {
          students[index] = { id, name, age, grade };
        }
        submitBtn.textContent = 'Add Student';
        studentIdInput.value = '';
      } else {
        // Add
        students.push({ id: nextId++, name, age, grade });
      }

      form.reset();
      renderStudents();
    });

    // Edit student
    window.editStudent = function(id) {
      const student = students.find(s => s.id === id);
      if (student) {
        document.getElementById('name').value = student.name;
        document.getElementById('age').value = student.age;
        document.getElementById('grade').value = student.grade;
        studentIdInput.value = student.id;
        submitBtn.textContent = 'Update Student';
      }
    };

    // Delete student
    window.deleteStudent = function(id) {
      if (confirm('Are you sure you want to delete this student?')) {
        students = students.filter(s => s.id !== id);
        renderStudents();
      }
    };

    // Initial render
    renderStudents();
})()