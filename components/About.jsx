import Image from "next/image"

import styles from "@/styles/About.module.css"

const About = () => {
  return (
    <>
      <section id="about" className={styles.aboutSection}>
        <div className={styles.aboutContainer}>
          <div className={styles.aboutBox}>
            <div className={styles.details}>
              <h1 className={styles.afterLine}>👩‍💻 About Me</h1>
              <ul className={styles.list}>
                <li>🚀 Enthusiastic MERN Stack Developer with hands-on experience in building dynamic full-stack web applications.</li>
                <li>
                  💡 Strong grip on MongoDB, Express.js, React.js, and Node.js with a focus on building scalable and responsive solutions.
                </li>
                <li>🛠️ Experienced in RESTful APIs, JWT authentication, and frontend/backend integration.</li>
                <li>📚 Passionate about learning new technologies and constantly improving coding practices.</li>
                <li>💻 Hardworking and passionate job seeker with strong organizational skills.</li>
                <li>📢 Eager to secure an entry-level Junior Web Developer position.</li>
                <li>🦄 Ready to help team achieve company goals.</li>
              </ul>
            </div>
            <div className={styles.profilePic}>
              <div>
                <Image src="/picture.png" alt="profile pic" fill />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
export default About
