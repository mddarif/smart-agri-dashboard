import { useNavigate, Link } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded shadow w-80">
        <h2 className="text-xl font-semibold mb-4">Sign Up</h2>

        <input className="w-full p-2 border mb-3" placeholder="Name" />
        <input className="w-full p-2 border mb-3" placeholder="Email" />
        <input
          type="password"
          className="w-full p-2 border mb-4"
          placeholder="Password"
        />

        <button
          onClick={() => navigate("/login")}
          className="w-full bg-green-600 text-white py-2 rounded"
        >
          Register
        </button>

        <p className="text-sm mt-3 text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-green-600">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
