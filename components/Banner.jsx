import Image from "next/image"
import { Typewriter } from "react-simple-typewriter"
import { HiOutlineArrowCircleRight } from "react-icons/hi"

const words = ["ReactJS Developer", "NodeJS Developer", "MERN Stack Dev", "Express APIs Dev", "Full Stack Dev"]

import styles from "@/styles/Banner.module.css"

const Banner = ({ setActive }) => {
  return (
    <>
      <section id="home" className={styles.bannerSection}>
        <div className={styles.bannerContainer}>
          <div className={styles.bannerImg}>
            <Image src="/banner-img.svg" alt="Banner Image" width={400} height={400} priority />
          </div>

          <div className={styles.content}>

            <div className={styles.title}>
              I am Fahad
              <br />
              <div className={styles.typewriter}>
                <Typewriter words={words} loop={0} cursor />
              </div>
            </div>

            <p className={styles.details}>
              A passionate and hardworking developer with a strong interest in building challenging applications. 
              Currently pursuing a degree in Computer Science at "The Islamia University of Bahawalpur".
               Born and raised in Mailsi, Pakistan. Learning web technologies for over 1 year and eager to 
               contribute in collaborative team environments.


            </p>

            <div className={styles.connect}>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById("contact").scrollIntoView({ behavior: "smooth" })
                  setActive("contact")
                }}
                className={styles.connectBtn}
              >
                Let's Connect
                <span>
                  <HiOutlineArrowCircleRight />
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
export default Banner
