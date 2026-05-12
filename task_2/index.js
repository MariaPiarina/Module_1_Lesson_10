// 1. Исходные данные
const ordersArr = [4, 2, 1, 3]; 
const people = [ 
	{ 
		id: 1, 
		name: "Максим" 
	}, 
	{ 
		id: 2, 
		name: "Николай" 
	}, 
	{ 
		id: 3, 
		name: "Ангелина" 
	}, 
	{ 
		id: 4, 
		name: "Виталий" 
	}, 
]; 

// 2. Объявляем логику функции giveTalonsInOrder()
function giveTalonsInOrder(patients, orders){
    const queue = orders.map(id => patients.find(patient => patient.id === id));
    return queue;
}

// 3. Результат работы функции giveTalonsInOrder()
const result = giveTalonsInOrder(people, ordersArr);
console.log('result', result);