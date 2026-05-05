import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { setUserData } from "../redux/userSlice";

export default function SignupPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignUp = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const fullname = `${firstName} ${lastName}`; // ✅ FIXED

      const res = await axios.post(
        "http://localhost:8000/api/auth/signup",
        { fullname, email, password },
        { withCredentials: true } // ✅ IMPORTANT
      );

      console.log(res.data);

      alert("Signup successful ✅");

      // OPTIONAL: store user
      dispatch(setUserData(res.data.user));

      // ✅ Navigate properly
      navigate("/verify-email", { state: { email } });

      // reset form
      setFirstName("");
      setLastName("");
      setEmail("");
      setPassword("");

    } catch (error) {
      console.log(error);

      alert(
        error?.response?.data?.message || "Signup failed ❌"
      );
    } finally {
      setLoading(false);
    }
  };

  // Animations
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const items = useRef([]);
  const glowRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();

    tl.fromTo(
      leftRef.current,
      { opacity: 0, x: -30 },
      { opacity: 1, x: 0, duration: 1.2, ease: "expo.out" }
    )
      .fromTo(
        rightRef.current,
        { opacity: 0, x: 30 },
        { opacity: 1, x: 0, duration: 1.2, ease: "expo.out" },
        "-=1"
      )
      .fromTo(
        items.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, stagger: 0.08, duration: 0.8 },
        "-=0.6"
      );

    gsap.to(glowRef.current, {
      scale: 1.2,
      duration: 10,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }, []);

  const add = (el) => {
    if (el && !items.current.includes(el)) items.current.push(el);
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-black text-white">
      
      {/* LEFT SIDE */}
      <div
        ref={leftRef}
        className="hidden lg:flex flex-col justify-between p-16 border-r border-white/10"
      >
        <div
          ref={glowRef}
          className="absolute -top-20 -left-20 w-[500px] h-[500px] bg-cyan-600/10 blur-[140px] rounded-full"
        />

        <div>
          <h1 className="text-6xl font-bold mb-6">
            Experience <br />
            <span className="text-gray-500 italic">clarity.</span>
          </h1>
          <p className="text-gray-400">
            Join modern communication.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div
        ref={rightRef}
        className="flex items-center justify-center p-8"
      >
        <div className="w-full max-w-md space-y-6">

          <div ref={add}>
            <h2 className="text-3xl font-bold">Create account</h2>
            <p className="text-gray-400">
              Start your journey.
            </p>
          </div>

          <form onSubmit={handleSignUp} className="space-y-4">

            <div className="grid grid-cols-2 gap-4">
              <input
                ref={add}
                type="text"
                placeholder="First Name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
                className="p-3 rounded bg-gray-800"
              />

              <input
                ref={add}
                type="text"
                placeholder="Last Name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
                className="p-3 rounded bg-gray-800"
              />
            </div>

            <input
              ref={add}
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full p-3 rounded bg-gray-800"
            />

            <input
              ref={add}
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full p-3 rounded bg-gray-800"
            />

            <button
              ref={add}
              type="submit"
              className="w-full py-3 bg-white text-black rounded font-bold"
            >
              {loading ? "Loading..." : "Sign Up"}
            </button>
          </form>

          <p ref={add} className="text-center text-gray-400">
            Already have an account?{" "}
            <button
              onClick={() => navigate("/login")}
              className="text-white underline"
            >
              Login
            </button>
          </p>

        </div>
      </div>
    </div>
  );
}