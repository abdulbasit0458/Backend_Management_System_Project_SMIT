const joi = require('joi');
const singupSchema = joi.object({
  name: joi.string().min(3).max(30).required(),
  email: joi.string().email().required(),
  password: joi.string()
  .min(6).required()
  .pattern(new RegExp("^(?=.*[a-zA-Z])(?=.*[0-9])[a-zA-Z0-9]{6,30}$"))
  .required(),
});       
 
module.exports = { 
    singupSchema, 

};
