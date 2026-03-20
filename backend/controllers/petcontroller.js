// Change this:
exports.createPet = async (req, res) => {
  res.send("Pet created");
};

exports.getPets = async (req, res) => {
  res.send("Pets fetched");
};

// DELETE the module.exports = { ... } at the bottom!