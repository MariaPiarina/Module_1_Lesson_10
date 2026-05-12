// 1. Исходные данные
const student = { 
	name: 'Maxim', 
	programmingLanguage: 'JavaScript', 
} 

// 2. Объявляем логику функции handleObject()
function handleObject(obj, key, action){
    if (action === 'get'){
        return obj[key];
    }
    if (action === 'add'){
        obj[key] = '';
    }
    if (action === 'delete'){
        delete obj[key];
    }
    return obj;
}

// 3. Результат работы функции handleObject()
const result = handleObject(student, 'programmingLanguage', 'delete'); 
console.log('result', result); // { name: 'Maxim' }
// ---
let result1 = handleObject(student, 'programmingLanguage', 'add'); 
console.log('result', result1);
// ---
result1 = handleObject(student, 'name', 'get'); 
console.log('result', result1);