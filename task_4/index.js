// 1. Создаем функцию
function giveJobToStudent(student, jobName) {
  /*
  Args:
    student: объект, содержащий информацию о студенте;
    jobName: название новой работы студента;
  Returns:
    обновленный объект студента с новой работой;
  */
  let message = `Поздравляем! У студента ${student.fullName} появилась новая работа! Теперь он ${jobName}`;
  alert(message);
  return {
    ...student,
    job: jobName,
  }
}

// 2. Исходные данные
const student = {
  fullName: 'Максим',
  experienceInMonths: 12,
  stack: ['HTML', 'CSS', 'JavaScript', 'React'],
}

// 3. Проверка функции
const updatedStudent = giveJobToStudent(student, 'веб-разработчик');
console.log('updatedStudent: ', updatedStudent);
/*
updatedStudent = {
    fullName: 'Максим',
    experienceInMonths: 12,
    stack: ['HTML', 'CSS', 'JavaScript', 'React'],
    job: 'веб-разработчик',
}
*/