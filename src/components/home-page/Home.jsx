import "./home.css";
import heroImage from "../../assets/hbdcake.jpg";
const Home = () => {
  return (
    <>
      <div className="home-content">
        <main className="home-container">
          <section className="home-first-section">
            <div className="home-div-first-sec">
              <p>
                {" "}
                Handcrafted cakes baked fresh daily with love and the finest
                ingredients. From celebrations to simple pleasures, find your
                perfect slice.
                <span> Order Your Happiness Today </span>{" "}
              </p>
            </div>
            <div className="home-image">
              <img src={heroImage} alt="hero image" />
            </div>
          </section>
          <section className="home-second-section"></section>
        </main>
      </div>
    </>
  );
};
export default Home;
