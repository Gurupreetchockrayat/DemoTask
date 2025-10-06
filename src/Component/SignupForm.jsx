const SignupForm = () => {
  return (
    <div className="right-section">
      <h2 className="title">Let’s get started<br></br> 
      with a few simple steps</h2>
      
      <form className="signup-form">
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" />
        </div>

        <div className="form-group">
          <label htmlFor="fullname">FullName</label>
          <input type="text" id="fullname" name="fullname" />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input type="password" id="password" name="password" />
        </div>

        <button type="submit" className="signup-btn">
          Sign up
        </button>
      </form>

      <p className="terms">
        By signing up, you agree to our{" "}
        <a href="">Terms of Service</a>.
      </p>

      <p className="login-text">
        Already have an account? <a href="">Log in</a>
      </p>
    </div>
  );
};

export default SignupForm;
