import LeftPanel from "../Component/Leftpanel";
import SignupForm from "../Component/Signupform";
import '../SignupPage.css'

const SignupPage = () => {
  return (
    <div className="signup-container">
      <div className="signup-card">
        <LeftPanel />
        <SignupForm />
      </div>
    </div>
  );
};

export default SignupPage;
