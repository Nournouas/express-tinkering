class SpecialError extends Error{
  constructor(message){
    super(message);
    this.name = "cant find"
    this.status = 404
  }
}

module.exports = SpecialError