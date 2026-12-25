import { Worker } from './modules/worker.js';

const worker1 = new Worker(
    'Иван', 'Иванов', '03-15-1990', 'Программист'
);

const worker2 = new Worker(
    'Алексей', 'Петров', '07-20-1995', 'Дизайнер'
);

const worker3 = new Worker(
    'Мария', 'Соколова', '12-10-2002', 'Менеджер'
);

const worker4 = new Worker(
    'Анна', 'Смирнова', '12-10-2002', 'Аналитик'
);

const worker5 = new Worker(
    'Дмитрий', 'Волков', '09-25-1988', 'Директор'
);

worker1.rate = 2500;
worker2.rate = 1800;
worker3.rate = 2000;
worker5.rate = 3500;

worker4.rate = 500;

worker1.addDays(10);
worker1.addDays(12);

worker2.addDays(8);
worker2.addDays(10);
worker2.addDays(-2);

worker3.addDays(10);
worker3.addDays(10);
worker3.addDays(50);

worker4.addDays(12);
worker4.addDays(10);

worker5.addDays(5);
worker5.addDays(8);
worker5.addDays(7);

const workers = [
    worker1,
    worker2,
    worker3,
    worker4,
    worker5
];

console.log('Зарплаты сотрудников:');

workers.forEach(worker => {
    console.log(
        worker.getFullName() +
        ' - ' +
        worker.getSalary() +
        ' рублей'
    );
});

console.log('Больше всех отработали:');

Worker.whoWorkedMore(...workers);

console.log('Самые молодые сотрудники:');

Worker.whoIsYounger(...workers);
