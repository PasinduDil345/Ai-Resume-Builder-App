import { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Phone,
  Briefcase,
  GraduationCap,
  Sparkles,
} from "lucide-react";

export default function App() {
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    email: "",
    phone: "",
    skills: "",
    education: "",
    experience: "",
  });

  const [summary, setSummary] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const generateSummary = () => {
    setSummary(
      `${formData.name} is a passionate ${formData.role} with expertise in ${formData.skills}. Dedicated to creating innovative digital experiences and solving real-world problems using technology.`
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-orange-950 text-white p-6">

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8">

        {/* LEFT PANEL */}

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-zinc-900/70 backdrop-blur-lg border border-orange-500/20 rounded-3xl p-8 shadow-2xl"
        >

          <h1 className="text-5xl font-bold mb-2">
            PHORIZONE AI
          </h1>

          <p className="text-orange-400 mb-8 text-lg">
            Advanced Resume Builder
          </p>

          <div className="space-y-5">

            <div className="flex items-center bg-zinc-800 rounded-2xl p-4">
              <User className="mr-3 text-orange-400" />
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                onChange={handleChange}
                className="bg-transparent outline-none w-full"
              />
            </div>

            <div className="flex items-center bg-zinc-800 rounded-2xl p-4">
              <Briefcase className="mr-3 text-orange-400" />
              <input
                type="text"
                name="role"
                placeholder="Job Role"
                onChange={handleChange}
                className="bg-transparent outline-none w-full"
              />
            </div>

            <div className="flex items-center bg-zinc-800 rounded-2xl p-4">
              <Mail className="mr-3 text-orange-400" />
              <input
                type="email"
                name="email"
                placeholder="Email"
                onChange={handleChange}
                className="bg-transparent outline-none w-full"
              />
            </div>

            <div className="flex items-center bg-zinc-800 rounded-2xl p-4">
              <Phone className="mr-3 text-orange-400" />
              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                onChange={handleChange}
                className="bg-transparent outline-none w-full"
              />
            </div>

            <textarea
              name="skills"
              placeholder="Skills (React, Java, UI/UX...)"
              rows="3"
              onChange={handleChange}
              className="w-full bg-zinc-800 rounded-2xl p-4 outline-none"
            />

            <textarea
              name="education"
              placeholder="Education"
              rows="3"
              onChange={handleChange}
              className="w-full bg-zinc-800 rounded-2xl p-4 outline-none"
            />

            <textarea
              name="experience"
              placeholder="Experience"
              rows="4"
              onChange={handleChange}
              className="w-full bg-zinc-800 rounded-2xl p-4 outline-none"
            />

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={generateSummary}
              className="w-full bg-orange-500 hover:bg-orange-600 transition py-4 rounded-2xl font-bold text-lg flex items-center justify-center"
            >
              <Sparkles className="mr-2" />
              Generate AI Summary
            </motion.button>

          </div>
        </motion.div>

        {/* RIGHT PANEL */}

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white text-black rounded-3xl p-10 shadow-2xl"
        >

          <div className="flex items-center gap-6 border-b pb-8">

            <div className="w-28 h-28 rounded-full bg-orange-500 flex items-center justify-center text-4xl font-bold text-white">
              {formData.name
                ? formData.name.charAt(0)
                : "P"}
            </div>

            <div>
              <h1 className="text-5xl font-bold">
                {formData.name || "Your Name"}
              </h1>

              <p className="text-xl text-zinc-600 mt-2">
                {formData.role || "Professional Role"}
              </p>

              <div className="mt-4 text-zinc-700">
                <p>{formData.email}</p>
                <p>{formData.phone}</p>
              </div>
            </div>

          </div>

          <div className="mt-8">

            <h2 className="text-2xl font-bold mb-3">
              Professional Summary
            </h2>

            <p className="text-zinc-700 leading-relaxed">
              {summary ||
                "Your AI-generated professional summary will appear here."}
            </p>

          </div>

          <div className="mt-8">

            <h2 className="text-2xl font-bold mb-3">
              Skills
            </h2>

            <div className="flex flex-wrap gap-3">
              {formData.skills
                .split(",")
                .filter(Boolean)
                .map((skill, index) => (
                  <span
                    key={index}
                    className="bg-orange-100 text-orange-700 px-4 py-2 rounded-full font-medium"
                  >
                    {skill.trim()}
                  </span>
                ))}
            </div>

          </div>

          <div className="mt-8">

            <h2 className="text-2xl font-bold mb-3 flex items-center">
              <GraduationCap className="mr-2" />
              Education
            </h2>

            <p className="text-zinc-700 whitespace-pre-line">
              {formData.education ||
                "Your education details will appear here."}
            </p>

          </div>

          <div className="mt-8">

            <h2 className="text-2xl font-bold mb-3">
              Experience
            </h2>

            <p className="text-zinc-700 whitespace-pre-line">
              {formData.experience ||
                "Your experience details will appear here."}
            </p>

          </div>

          <button className="mt-10 w-full bg-black text-white py-4 rounded-2xl font-bold hover:bg-zinc-800 transition">
            Export Resume PDF
          </button>

        </motion.div>

      </div>

    </div>
  );
}