// 1. Исходные данные
const users = [ 
	{ 
		username: 'David', 
		status: 'online', 
		lastActivity: 10 
	}, 
	{ 
		username: 'Lucy', 
		status: 'offline', 
		lastActivity: 22 
	}, 
	{ 
		username: 'Bob', 
		status: 'online', 
		lastActivity: 104 
	} 
];

// 2. Создаем новый массив onlineUsers
let onlineUsers = users.filter(user => user.status === 'online');

// 3. Выводим сообщение с аналитикой
let usersOnlineNames = onlineUsers.map(user => user.username).join(', ');
alert(`Сейчас в онлайн следующие пользователи: ${usersOnlineNames}`);