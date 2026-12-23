import mudeerFotball from "./images/mudeerFotball.jpeg";
import mudeerProfesional from "./images/mudeerProfesional.jpg";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faYoutube,
  faFacebook,
  faInstagram,
  faTiktok,
  faGithub,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";

const Card = () => {
  return (
    <>
      <div className="mh-[100vh] w-full grid grid-cols-1 gap-3   p-10 border-6 border-black md:flex lg:gap-15 ">
        {" "}
        <div className="border-2 mh-[50vh] w-full m-auto p-3 flex flex-col gap-2 rounded-2xl md:gap-3 h-[100vh] lg:gap-0 lg:h-[85vh] mt-0    ">
          <h1 className="text-center">Profesional Accounts </h1>

          <img
            className="border-2 h-50 w-[80%] m-auto  rounded-2xl lg:w-[60%] "
            src={mudeerProfesional}
            alt=""
          />

          <ul className="flex  justify-around">
            <li>
              <a href="https://web.facebook.com/profile.php?id=61579496741287">
                <FontAwesomeIcon
                  icon={faFacebook}
                  className="text-blue-600 text-2xl"
                />
              </a>
            </li>

            <li>
              <a href="https://www.linkedin.com/in/mudeer-khan/">
                <FontAwesomeIcon
                  icon={faLinkedin}
                  className="text-blue-700 text-2xl"
                />
              </a>
            </li>

            <li>
              <a href="https://www.tiktok.com/@afridi_x_dev">
                <FontAwesomeIcon
                  icon={faTiktok}
                  className="text-black text-2xl"
                />
              </a>
            </li>

            <li>
              <a href="https://www.youtube.com/@friendlyenglishstudio">
                <FontAwesomeIcon
                  icon={faYoutube}
                  className="text-red-600 text-2xl"
                />
              </a>
            </li>
            <li>
              <a href="https://github.com/repos">
                <FontAwesomeIcon
                  icon={faGithub}
                  className="text-black text-2xl"
                />
              </a>
            </li>

            <li>
              <a href="https://www.instagram.com/mudeer_1319/">
                <FontAwesomeIcon
                  icon={faInstagram}
                  className="text-pink-500 text-2xl"
                />
              </a>
            </li>
          </ul>

          <div className="w-full space-y-2 text-center text-sm">
            <p>💻 MERN Stack Developer</p>
            <p>🚀 Full Stack Web Developer</p>
            <p>⚛️ React | Node | Express | MongoDB</p>
            <p>🌐 Building Modern Web Solutions</p>
            <p>📩 Open to New Opportunities</p>
          </div>
        </div>
        <div className="border-2 mh-[50vh] w-full m-auto p-3 flex flex-col gap-2 justify-between rounded-2xl md:gap-8 h-[100vh] lg:gap-0 lg:h-[85vh] mt-0">
          <h1 className="text-center">Football Accounts </h1>

          <img
            className="border-2 h-50 w-[80%] m-auto  rounded-2xl lg:w-[60%]  "
            src={mudeerFotball}
            alt=""
          />

          <ul className="flex gap-5 justify-around">
            <li>
              <a href="https://web.facebook.com/profile.php?id=61597740356247">
                <FontAwesomeIcon
                  icon={faFacebook}
                  className="text-blue-600 text-2xl"
                />
              </a>
            </li>

            <li>
              <a href="https://www.tiktok.com/@mudeer_official19">
                <FontAwesomeIcon
                  icon={faTiktok}
                  className="text-black text-2xl"
                />
              </a>
            </li>

            <li>
              <a href="https://www.youtube.com/channel/UCXkGMrPdhV50hkw1AZ_1tNw">
                <FontAwesomeIcon
                  icon={faYoutube}
                  className="text-red-600 text-2xl"
                />
              </a>
            </li>

            <li>
              <a href="https://www.instagram.com/itsmudeer2026/">
                <FontAwesomeIcon
                  icon={faInstagram}
                  className="text-pink-500 text-2xl"
                />
              </a>
            </li>
          </ul>

          <div className="w-full space-y-2 text-center text-sm">
            <p>⚽ Football Lover & Passionate Player</p>
            <p>🔥 Always Playing for My Dreams</p>
            <p>🏆 Dream Big & Work Hard</p>
            <p>❤️ Football Is My Passion</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Card;
