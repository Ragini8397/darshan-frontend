import { useNavigate } from "react-router-dom";
import VideoSection from "./VideoSection";
import ImageGallery from "./ImageGallery";

function Home({ text }) {
  const navigate = useNavigate(); // 👈 define navigate here

  return (
    <main className="home">
      <h1>{text.title}</h1>
      <h3>{text.subtitle}</h3>

      <p>{text.description}</p>

      <section className="info">
        <h2>{text.darshanInfoTitle}</h2>
        <p>{text.darshanInfoText}</p>
      </section>

      <ImageGallery />

      <VideoSection />

      <button
        className="register-btn"
        onClick={() => navigate("/register")}
      >
        {text.registerBtn}
      </button>
    </main>
  );
}

export default Home;
