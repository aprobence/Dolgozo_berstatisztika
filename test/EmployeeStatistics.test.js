import { beforeEach, it, expect, describe } from "vitest";
import { EmployeeStatistics } from "../src/EmployeeStatistics";

describe("EmployeeStatistics", () => {
    const employeeStatistics = new EmployeeStatistics([]);
    beforeEach(() => {
        employeeStatistics.employees = [
            { name: "Alice", age: 30, salary: 50000 },
            { name: "Bob", age: 25, salary: 45000 },
            { name: "Charlie", age: 35, salary: 55000 },
            { name: "David", age: 28, salary: 48000 },
            { name: "Eve", age: 32, salary: 52000 },
        ];
    });

    const employeeStatistics2 = new EmployeeStatistics([
        { name: "Alice", age: 30, salary: 50000 },
        { name: "Bob", age: 25, salary: 45000 },
    ]);

    const employeeStatistics3 = new EmployeeStatistics([
        { name: "Charlie", age: 35, salary: 55000 },
        { name: "David", age: 28, salary: 48000 },
        { name: "Eve", age: 32, salary: 52000 },
    ]);

    describe("Error handling", () => {
        it("should throw an error when initialized with null or undefined", () => {
            expect(() => new EmployeeStatistics(null)).toThrow("A dolgozók megadása kötelező");
            expect(() => new EmployeeStatistics(undefined)).toThrow("A dolgozók megadása kötelező");
        });

        it("should throw error when calling methods on an empty list", () => {
            const emptyStats = new EmployeeStatistics([]);
            const expectedError = "Nincsenek dolgozók az adatbázisban";

            expect(() => emptyStats.getAverageSalary()).toThrow(expectedError);
            expect(() => emptyStats.getMaxSalary()).toThrow(expectedError);
            expect(() => emptyStats.getMinSalary()).toThrow(expectedError);
            expect(() => emptyStats.getAverageAge()).toThrow(expectedError);
            expect(() => emptyStats.getHighestPaidEmployee()).toThrow(expectedError);
        });
    });

    describe("getAverageSalary", () => {
        it("should return the average salary of all employees", () => {
            const averageSalary = employeeStatistics.getAverageSalary();
            expect(averageSalary).toBe(50000);
        });
        it("should return the average salary of employees in employeeStatistics2", () => {
            const averageSalary = employeeStatistics2.getAverageSalary();
            expect(averageSalary).toBe(47500);
        });
        it("should return the average salary of employees in employeeStatistics3", () => {
            const averageSalary = employeeStatistics3.getAverageSalary();
            expect(averageSalary).toBe(51666.666666666664);
        });
    });

    describe("getMaxSalary", () => {
        it("should return the maximum salary among all employees", () => {
            const maxSalary = employeeStatistics.getMaxSalary();
            expect(maxSalary).toBe(55000);
        });
        it("should return the maximum salary of employees in employeeStatistics2", () => {
            const maxSalary = employeeStatistics2.getMaxSalary();
            expect(maxSalary).toBe(50000);
        });
        it("should return the maximum salary of employees in employeeStatistics3", () => {
            const maxSalary = employeeStatistics3.getMaxSalary();
            expect(maxSalary).toBe(55000);
        });
    });

    describe("getMinSalary", () => {
        it("should return the minimum salary among all employees", () => {
            const minSalary = employeeStatistics.getMinSalary();
            expect(minSalary).toBe(45000);
        });
        it("should return the minimum salary of employees in employeeStatistics2", () => {
            const minSalary = employeeStatistics2.getMinSalary();
            expect(minSalary).toBe(45000);
        });
        it("should return the minimum salary of employees in employeeStatistics3", () => {
            const minSalary = employeeStatistics3.getMinSalary();
            expect(minSalary).toBe(48000);
        });
    });

    describe("getAverageAge", () => {
        it("should return the average age of all employees", () => {
            const averageAge = employeeStatistics.getAverageAge();
            expect(averageAge).toBe(30);
        });
        it("should return the average age of employees in employeeStatistics2", () => {
            const averageAge = employeeStatistics2.getAverageAge();
            expect(averageAge).toBe(27.5);
        });
        it("should return the average age of employees in employeeStatistics3", () => {
            const averageAge = employeeStatistics3.getAverageAge();
            expect(averageAge).toBe(31.666666666666668);
        });
    });

    describe("getHighestPaidEmployee", () => {
        it("should return the name of the highest paid employee", () => {
            const highestPaidEmployee = employeeStatistics.getHighestPaidEmployee();
            expect(highestPaidEmployee).toBe("Charlie");
        });
        it("should return the name of the highest paid employee in employeeStatistics2", () => {
            const highestPaidEmployee = employeeStatistics2.getHighestPaidEmployee();
            expect(highestPaidEmployee).toBe("Alice");
        });
        it("should return the name of the highest paid employee in employeeStatistics3", () => {
            const highestPaidEmployee = employeeStatistics3.getHighestPaidEmployee();
            expect(highestPaidEmployee).toBe("Charlie");
        });
    });
});