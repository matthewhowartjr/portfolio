import "./App.css";
import Icon from "./components/Icon";
import Navbar from "./components/Navbar";

function App() {
  return (
    <>
      <section id="home" className="heroSection">
        <Navbar />
        <div className="heroContainer">
          <h1 className="heroHeader">
            <span>Hi, my name is</span>
            <span>Matthew Howart</span>
            <span>I like to solve problems</span>
          </h1>

          <p>
            I am a full stack developer that specializes in solving problems.
            Whether you are looking increase conversion rates, build innovative
            features for your software, or looking to build a revolutionary
            start up I am your guy!
          </p>

          <div className="ctaWrapper">
            <a className="ctaButton" href="/contact">
              Get in touch
            </a>
          </div>
        </div>

        <div className="meContainer">
          <img className="me" src="/me2.jpg" />
          <div className="iconsContainer">
            <Icon name="github" color="black" className="icon" />
            <Icon name="linkedin" color="black" className="icon" />
            <Icon name="x" color="black" className="icon" />
            <Icon name="resume" color="black" className="icon" />
          </div>
        </div>
      </section>

      {/* <section id="about" className="aboutSection">
        <h2>About Me</h2>
        <div className="aboutContainer">
          <p>
            My name is Matthew Howart and I have a passion for all things tech
            related since I was just a little guy! I grew up without a lot of
            money, but I was fortunate enough to have my own computer since I
            was a middle schooler. It wasn't the fastest computer around either,
            but it was defintely a game changer for me. Seeing people on the
            internet make these cool applications always got me interested in
            how I can do that too. I used to spend hours after school watching
            tutorials on how to code, how to use Photoshop, Blender, After
            Effects, and so much more!
            <br />
            <br />
            Now in 2025, I can develop applications with ease for the web,
            desktop, and mobile. Need a database with user authentication? No
            problem. Need to gather data from a 3rd party API? Say less. Want
            your website to also serve as a desktop and mobile app? Ezpz. If it
            has been done before, then I can do it too; And if it hasn't been
            done before I will be the first to do so.
          </p>
        </div>
      </section> */}

      <section id="work" className="workSection">
        <h2>Work Experience</h2>
        <div className="workWrapper">
          <div className="workContainer">
            <h3>
              Full Stack Developer &middot; Dustout{" "}
              <span className="timeline">August 2020 - current</span>
            </h3>
            <ul>
              <li>
                I Designed, developed, and hosted our website for air duct
                cleaning services. I built user authentication where users can
                view and manage their service appointments, get a quote for
                services and book directly online. I also built a custom CMS for
                blog posts and service areas.
              </li>
              <li>
                I also worked on our marketing campaigns through Google and
                Facebook. I did a/b testing on landing pages I developed to
                maximize conversion rates, set up retargeting ads, and created
                lead funnels from user submitted data. In the end, we doubled
                our revenue from my marketing strategies.
              </li>
              <li>
                We have a seperate project where we are building customer
                relationship management software for field service businesses. I
                have implemented many features like employee time tracking,
                custom calendar for scheduling and dispatching technicians,
                customer pipelines to help maintain customer happiness and
                create lead funnels, inventory tracking, and much more.
              </li>
            </ul>
          </div>

          <div className="workContainer">
            <h3>
              Web Developer &middot; Synergy{" "}
              <span className="timeline">Sept 2015 - July 2016</span>
            </h3>
            <ul>
              <li>
                I developed a property rental site for customers to view
                available properties and allow them to pay their rent online.
              </li>
              <li>
                I worked with our marketing and accounting team to come up with
                new landing pages, strategize new discounts/deals, and to ensure
                available properties and pricing is up to date.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section id="projects" className="projectsSection"></section>

      <section id="contact" className="contactSection"></section>
    </>
  );
}

export default App;
