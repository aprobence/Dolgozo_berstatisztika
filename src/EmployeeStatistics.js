export class EmployeeStatistics {
    /**
     * @param {Employee[]} employees
     */
    constructor(employees) {
        if (employees === null || employees === undefined) {
            throw new Error("A dolgozók megadása kötelező");
        }
        this.employees = employees;
    }

    #validateNotEmpty() {
        if (this.employees.length === 0) {
            throw new Error("Nincsenek dolgozók az adatbázisban");
        }
    }
    getAverageSalary() {
        this.#validateNotEmpty();
        let sum = 0;
        for (const employee of this.employees) {
            sum += employee.salary;
        }
        return sum / this.employees.length;
    }

    getMaxSalary() {
        this.#validateNotEmpty();
        let max = this.employees[0].salary;
        for (const employee of this.employees) {
            if (employee.salary > max) {
                max = employee.salary;
            }
        }
        return max;
    }

    getMinSalary() {
        this.#validateNotEmpty();
        let min = this.employees[0].salary;
        for (const employee of this.employees) {
            if (employee.salary < min) {
                min = employee.salary;
            }
        }
        return min;
    }

    getAverageAge() {
        this.#validateNotEmpty();
        let sum = 0;
        for (const employee of this.employees) {
            sum += employee.age;
        }
        return sum / this.employees.length;
    }

    getHighestPaidEmployee() {
        this.#validateNotEmpty();
        let highestPaid = this.employees[0];
        for (const employee of this.employees) {
            if (employee.salary > highestPaid.salary) {
                highestPaid = employee;
            }
        }
        return highestPaid.name;
    }
}

class Employee {
    /**
     * @param {string} name
     * @param {number} age
     * @param {number} salary
     */
    constructor(name, age, salary) {
        this.name = name;
        this.age = age;
        this.salary = salary;
    }
}