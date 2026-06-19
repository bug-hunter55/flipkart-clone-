import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../redux/store";
import Navbar from "../components/Navbar";
import { loginSuccess } from "../redux/slices/authSlice";

const Profile = () => {
  const dispatch = useDispatch();

  const user = useSelector(
    (state: RootState) => state.auth.user
  );

  
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [password, setPassword] = useState(
    user?.password || ""
  );

  
  const handleSave = () => {
    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    dispatch(
      loginSuccess({
        name,
        email,
        password,
      })
    );

    alert("Profile Updated Successfully");
  };

  return (
    <>
      <Navbar />

      <div className="bg-[#f1f3f6] min-h-screen flex justify-center items-center p-6">

        <div className="bg-white w-[400px] p-6 rounded shadow">

          <h1 className="text-2xl font-bold mb-6 text-center">
            My Profile
          </h1>
           <div className="mb-4">
            <label className="font-semibold block mb-1">
              Name
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              className="w-full border p-2 rounded"
              placeholder="Enter your name"
            />
          </div>

         
          <div className="mb-4">
            <label className="font-semibold block mb-1">
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              className="w-full border p-2 rounded"
              placeholder="Enter your email"
            />
          </div>

         
          <div className="mb-6">
            <label className="font-semibold block mb-1">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              className="w-full border p-2 rounded"
              placeholder="Enter password"
            />
          </div>
          <button
            onClick={handleSave}
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            Save Changes
          </button>

        </div>
      </div>
    </>
  );
};

export default Profile;