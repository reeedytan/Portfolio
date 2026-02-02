import image_dda573062b019a4341f2c2082c5ec1fee3ce599a from "figma:asset/dda573062b019a4341f2c2082c5ec1fee3ce599a.png";
import image_comlab from "figma:asset/1eec9fb98baee906f7044d5593cba739e8ab63b0.png";
import image_handyhub from "figma:asset/0f809bae23663bc08262aea8f786785740e4212d.png";
import { useState, useEffect } from "react";
import {
  Menu,
  X,
  Facebook,
  Instagram,
  Mail,
} from "lucide-react";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "home",
        "about",
        "projects",
      ];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;

          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetBottom
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  const projects = [
    {
      title: "ComLab Attendance System",
      description:
        "A comprehensive attendance tracking system for computer laboratory management, allowing students and teachers to efficiently monitor and record lab usage.",
      image: image_comlab,
    },
    {
      title: "HandyHub",
      description:
        "A construction equipment rental platform that streamlines the process of renting heavy machinery and tools for construction projects.",
      image: image_handyhub,
    },
  ];

  return (
    <div className="min-h-screen bg-amber-50 text-neutral-800">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-amber-50/95 backdrop-blur-sm border-b border-amber-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="text-2xl font-bold bg-gradient-to-r from-amber-700 to-amber-900 bg-clip-text text-transparent">
              Portfolio
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {[
                "home",
                "about",
                "projects",
              ].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize transition-colors ${
                    activeSection === section
                      ? "text-amber-800 font-semibold"
                      : "text-neutral-600 hover:text-amber-700"
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-neutral-800"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X size={24} />
              ) : (
                <Menu size={24} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-amber-100 border-t border-amber-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {[
                "home",
                "about",
                "projects",
              ].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`block w-full text-left px-3 py-2 capitalize ${
                    activeSection === section
                      ? "text-amber-800 bg-amber-200 font-semibold"
                      : "text-neutral-600 hover:text-amber-700 hover:bg-amber-100"
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center px-4 pt-16"
      >
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
          </div>
          <h2 className="text-xl md:text-2xl text-neutral-600 mb-2">Hi! my name is</h2>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-amber-700 via-amber-800 to-amber-900 bg-clip-text text-transparent">
            Tristan Calumba
          </h1>
          <p className="text-xl md:text-2xl text-neutral-700 mb-8">
            BSIT Student in STI Ormoc
          </p>
          <p className="text-lg text-neutral-600 mb-12 max-w-2xl mx-auto">
            Crafting elegant solutions to complex problems with
            modern web technologies. Passionate about creating
            user-friendly applications that make a difference.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="min-h-screen flex items-center justify-center px-4 py-20 bg-amber-100/50"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-amber-700 to-amber-900 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src={
                  image_dda573062b019a4341f2c2082c5ec1fee3ce599a
                }
                alt="Profile"
                className="rounded-2xl shadow-lg border-2 border-amber-300"
              />
            </div>
            <div className="space-y-6">
              <p className="text-neutral-700 text-lg leading-relaxed">
                You can call me Tristan or Tantan. I currently live in Ipil, Leyte. I’m an approachable person, so feel free to talk to me anytime. As for my hobbies, I enjoy playing video games, especially RPGs, visual novels, and story-driven games.
              </p>
              <p className="text-neutral-700 text-lg leading-relaxed">
                When it comes to programming, I’m still learning from scratch and gradually improving my skills. I want to keep building experience by creating projects and exploring new ideas.
              </p>
              <p className="text-neutral-700 text-lg leading-relaxed">
                In the future, I hope to become a capable programmer with a stable job in the tech field. My ultimate goal is to achieve my dreams and live a meaningful life.
              </p>
              <div className="flex gap-4 pt-4">
                <a
                  href="https://www.facebook.com/reeedytan" target="_blank"
                  className="p-3 bg-amber-200 border border-amber-300 rounded-lg hover:bg-amber-300 transition-all"
                >
                  <Facebook
                    size={24}
                    className="text-amber-800"
                  />
                </a>
                <a
                  href="https://www.instagram.com/reeedytan/" target="_blank"
                  className="p-3 bg-amber-200 border border-amber-300 rounded-lg hover:bg-amber-300 transition-all"
                >
                  <Instagram
                    size={24}
                    className="text-amber-800"
                  />
                </a>
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=tantanmaycalumba27@gmail.com" target="_blank"
                  className="p-3 bg-amber-200 border border-amber-300 rounded-lg hover:bg-amber-300 transition-all"
                >
                  <Mail size={24} className="text-amber-800" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="min-h-screen flex items-center justify-center px-4 py-20"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-amber-700 to-amber-900 bg-clip-text text-transparent">
            Projects
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-white border border-amber-200 rounded-2xl overflow-hidden hover:border-amber-400 hover:shadow-lg transition-all"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover"
                  />
                </div>
                <div className="p-6 space-y-4">
                  <h3 className="text-2xl font-bold text-neutral-800">
                    {project.title}
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-amber-100 border-t border-amber-200 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-neutral-600">
          <p> “Simplicity is the ultimate sophistication.” — Leonardo da Vinci</p>
        </div>
      </footer>
    </div>
  );
}
