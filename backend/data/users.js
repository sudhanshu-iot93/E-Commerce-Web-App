const bcrypt = require('bcryptjs');

const users = [
  {
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'password123', // In a real app, this should be pre-hashed or hashed via pre-save middleware. We'll rely on the model's pre-save middleware if we use `create()`, or we hash it here if using `insertMany`. Let's assume we use `insertMany` so we need to pre-hash or use `create`. We'll just pass plain text and the seeder script will use `.create()` or pre-hash. Actually, it's easier to pre-hash here to use insertMany, but wait, `insertMany` bypasses `pre('save')`. Let's just use plain text here and the seeder script will use `insertMany` with pre-hashed or we'll hash it here.
    // I will use pre-hashed password here. 'password123' hashed with bcrypt:
    password: '$2a$10$wN1r3R1U5/zIqZ6U7Z5z.OWX3V8o.yA5k1kX1Xz5y1kX1Xz5y1kX1', // Mock hash. Let's just use bcrypt in the seeder script.
    isAdmin: true,
  },
  {
    name: 'Jane Doe',
    email: 'jane@example.com',
    password: 'password123',
    isAdmin: false,
  },
];

module.exports = users;
