export class Person {
    #birthday;

    constructor(firstName, lastName, birthday) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.#birthday = birthday;
    }

    get birthday() {
        return this.#birthday;
    }

    getFullName() {
        return this.firstName + ' ' + this.lastName;
    }

    getAge() {
        const [month, day, year] = this.#birthday
            .split('-')
            .map(Number);

        const today = new Date();
        const birthDate = new Date(year, month - 1, day);

        let age = today.getFullYear() - birthDate.getFullYear();

        const monthDifference =
            today.getMonth() - birthDate.getMonth();

        if (
            monthDifference < 0 ||
            (monthDifference === 0 &&
                today.getDate() < birthDate.getDate())
        ) {
            age--;
        }

        if (age % 100 >= 11 && age % 100 <= 14) {
            return age + ' лет';
        }

        if (age % 10 === 1) {
            return age + ' год';
        }

        if (age % 10 >= 2 && age % 10 <= 4) {
            return age + ' года';
        }

        return age + ' лет';
    }
}