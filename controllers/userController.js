let users = [
  { id: 1, name: 'Bati' },
  { id: 2, name: 'Ebba' },
  { id: 3, name: 'Chala' }
];

exports.getUsers = (req, res) => {
  res.json(users);
};

// CREATE user
exports.createUser = (req, res) => {
  const newUser = req.body;
  users.push(newUser);
  res.status(201).json(users);
};

// UPDATE user
exports.updateUser = (req, res) => {
  const { id } = req.params;
  const updatedUser = req.body;

  users = users.map(user => user.id == id ? { ...user, ...req.body } : user); //replacing old user new user without changing id
  res.json(users);
};
// DELETE user
exports.deleteUser = (req, res) => {
  const { id } = req.params;
  users = users.filter(user => user.id != id);
  res.status(204).send();
};
