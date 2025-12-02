import React, { useContext } from "react";
import { FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { AuthContext } from "../../provider/AuthProvider";

// const SocialLogin = ({ showGoogle = true, showGithub = false }) => {
  const SocialLogin = () => {
  const { user, loginWithGoogle, loginWithGithub } = useContext(AuthContext);
  const handleGoogleLogin = () => {
    loginWithGoogle()
      .then((result) => {
        console.log("Google user:", result.user);
      })
      .catch((error) => console.log(error.message));
  };

  const handleGithubLogin = () => {
    loginWithGithub()
      .then((result) => {
        console.log("GitHub user:", result.user);
      })
      .catch((error) => console.log(error.message));
  };
  return (
    <div>
      <h2 className="font-bold mb-5">Login With</h2>
      <div className="space-y-3">
        {!user && (
          <button onClick={handleGoogleLogin} className="btn btn-secondary btn-outline w-full">
            <FcGoogle size={24}></FcGoogle>Login With Google
          </button>
        )}
        {!user && (
          <button onClick={handleGithubLogin} className="btn btn-primary btn-outline w-full">
            <FaGithub size={24}></FaGithub>Login With GitHub
          </button>
        )}
      </div>
    </div>
  );
};

export default SocialLogin;
