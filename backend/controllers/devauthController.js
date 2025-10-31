const user = require("../models/users");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const handleError = (error) => {
  let errors = { first_name: "", last_name: "", email: "", password: "" };
  console.log(error.message, error.code);

  //validation errors from mongoose model
  if (error.message.includes("user validation failed")) {
    Object.values(error.errors).forEach(({ properties }) => {
      errors[properties.path] = properties.message;
    });
  }

  //admin limit reached
  if(error.code==="ADMIN_LIMIT_REACHED"){
    Object.assign(errors,error.fields);
  }

  //validation error for login
  if (error.code === "VALIDATION_ERROR") {
    Object.assign(errors, error.fields);
  }
  //Passwords Mismatch
  if (error.code === "PASSWORD_MISMATCH") {
    errors.password = error.message;
  }

  //Duplication Errors
  if (error.code === 11000) {
    errors.email = "Email has already been registered";
  }

  //User doesnt exist
  if (error.code === "USER_NON_EXISTENT") {
    errors.admins = error.message;
  }
  return errors;
};
//cookie generater
const maxAge = 3 * 60 * 60;
const createToken = (first_name, role) => {
  return jwt.sign({ first_name, role }, process.env.JWT_DEV, {
    expiresIn: maxAge,
  });
};

//signup
const signup = async (req, res) => {
  const { name, email, password, confirmpass } = req.body;
  const count = await user.countDocuments({role:"super_admin"});
  if (count < 1) {
    if (password === confirmpass) {
      const role="super_admin"
      try {
        const newuser = await user.create({
          name,
          email,
          password,
          role
        });
        const token = createToken(
          newuser.name,
          newuser.role,
          newuser.permissions
        );
        res.cookie("jwt", token, {
          httpOnly: true,
          maxAge: maxAge * 1000,
          secure: true,
          sameSite: "none",
        });
        res.status(201).json({ msg: "User created successfully" });
      } catch (error) {
        res.status(400).json(handleError(error));
      }
    } else {
      const error = new Error("Password do not match");
      error.code = "PASSWORD_MISMATCH";
      res.status(400).json(handleError(error));
    }
  }
  else{
    const error=new Error("Maximum number of super admins limit has been reached")
    error.code="ADMIN_LIMIT_REACHED";
    res.status(400).json(handleError(error));
  }
};

//login
const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const existinguser = await user.findOne({ email: email, role:"super_admin"});
    if (!existinguser) {
      const error = new Error("Admin not found contact supervisor for support");
      error.code = "USER_NON_EXISTENT";
      return res.status(404).json(handleError(error));
    }
    const isMatch = await bcrypt.compare(password, existinguser.password);
    if (!isMatch) {
      const error = new Error("Invalid Password");
      error.code = "PASSWORD_MISMATCH";
      return res.status(400).json(handleError(error));
    } else {
      const token = createToken(existinguser.name, existinguser.role);
      res.cookie("jwt", token, {
        httpOnly: true,
        maxAge: maxAge * 1000,
        secure: true,
        sameSite: "none",
      });
      return res.status(200).json({ msg: "login successful" });
    }
  } catch (error) {
    res.status(400).json(handleError(error));
  }
};

const checkauth = (req, res) => {
  const token = req.cookies?.jwt;
  if (!token) {
    return res.status(401).json({ msg: "Token not found" });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_DEV);
    return res.status(200).json({ msg: decoded });
  } catch (error) {
    return res.status(403).json({ msg: "Invalid Token" });
  }
};

const logout = (req, res) => {
  try {
    res.clearCookie("jwt", {
      httpOnly: true,
      sameSite: "none",
      secure: true,
    });
    res.status(200).json({ msg: "Logged out successfully" });
  } catch (error) {
    res.status(500).json({ msg: "Error during logout" });
  }
};

const createUser = async (req, res) => {
  const {organisationId,email,role,permissions}=req.body
  console.log(req.body)
  try {
    const users=await user.create({organisationId,email,role,permissions})
    console.log(users);
    if(users){
      res.status(201).json({message:"User created successfully"})
    }
  } catch (error) {
    console.log(error)
    res.status(500).json({message:"Error creating user"})
  }
}

module.exports = { signup, login, checkauth, logout,createUser };
