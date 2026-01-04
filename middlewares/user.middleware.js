const { userBodySchema } = require("../validators/user.validationSchema");

exports.createUserValidationMiddleware = (req, res, next) => {
  try{
    //schema.parse(req.body);
  userBodySchema.parse(req.body);

  next();
  }catch(error){
    res.status(400).json({ errorMessage: error});
  }
}