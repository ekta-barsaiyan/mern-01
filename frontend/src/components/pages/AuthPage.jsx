import { useState } from "react";
import Login from "./Login";
import Registration from "./Registration";

function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div>
      {isLogin ? (
        <Login setIsLogin={setIsLogin} />
      ) : (
        <Registration setIsLogin={setIsLogin} />
      )}
    </div>
  );
}

export default AuthPage;