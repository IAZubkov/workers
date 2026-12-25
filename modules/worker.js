import { Person } from './person.js';

export class Worker extends Person {
    #rate = 1000;
    #days = 0;

    constructor(firstName, lastName, birthday, position) {
        super(firstName, lastName, birthday);

        this.position = position;
    }

    get rate() {
        return this.#rate;
    }

    set rate(value) {
        if (!Number.isFinite(value) || value < 1000) {
            console.error('Ставка должна быть не менее 1000 рублей');
            return;
        }

        this.#rate = value;
    }

    addDays(days) {
        const today = new Date();

        const daysInMonth = new Date(
            today.getFullYear(),
            today.getMonth() + 1,
            0
        ).getDate();

        if (!Number.isInteger(days) || days <= 0) {
            console.error('Количество дней должно быть целым числом больше 0');
            return;
        }

        if (this.#days + days > daysInMonth) {
            console.error('Превышено количество дней в текущем месяце');
            return;
        }

        this.#days += days;
    }

    getSalary() {
        let salary = this.#rate * this.#days;

        const birthdayMonth = Number(
            this.birthday.split('-')[0]
        );

        const currentMonth = new Date().getMonth() + 1;

        if (birthdayMonth === currentMonth) {
            salary += salary * 0.1;
        }

        return salary;
    }

    static whoWorkedMore(...workers) {
        if (workers.length === 0) {
            return;
        }

        const maxDays = Math.max(
            ...workers.map(worker => worker.#days)
        );

        workers.forEach(worker => {
            if (worker.#days === maxDays) {
                console.log(
                    'Больше всех отработал ' +
                    worker.getFullName() +
                    '. Количество рабочих дней - ' +
                    worker.#days
                );
            }
        });
    }

    static whoIsYounger(...workers) {
        if (workers.length === 0) {
            return;
        }

        const minAge = Math.min(
            ...workers.map(worker => parseInt(worker.getAge(), 10))
        );

        workers.forEach(worker => {
            if (parseInt(worker.getAge(), 10) === minAge) {
                console.log(
                    worker.getFullName() + ' ' + worker.getAge()
                );
            }
        });
    }
}