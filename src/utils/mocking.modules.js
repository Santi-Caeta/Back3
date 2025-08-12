import bcrypt from 'bcrypt';
import { faker } from '@faker-js/faker';

const generateUsers = (num) => {
    const users = [];
    for (let i = 0; i < num; i++) {
        const passwordHash = bcrypt.hashSync('coder123', 10);
        users.push({
            first_name: faker.person.firstName(),
            last_name: faker.person.lastName(),
            email: faker.internet.email(),
            password: passwordHash,
            role: i % 2 === 0 ? 'user' : 'admin',
            pets: []
        });
    }
    return users;
};

export { generateUsers };