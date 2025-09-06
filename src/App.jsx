import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function App() {
  useEffect(() => {
    const css = `
      @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700&display=swap');
      *{margin:0;padding:0;box-sizing:border-box;}
      body{
        margin:0;
        height:100vh;
        width:100%;
        font-family:'Orbitron',sans-serif;
        color:#d6f6ff;
        display:flex;
        justify-content:center;
        align-items:center;
        text-align:center;
        overflow:hidden;
        background:url('https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80') no-repeat center center/cover;
      }
      .overlay{
        position:absolute;
        top:0;left:0;width:100%;height:100%;
        background:rgba(0,0,20,0.75);
        z-index:0;
      }
      .content{
        position:relative;
        z-index:1;
        padding:20px;
      }
      h1{
        font-size:3rem;
        color:#00f6ff;
        text-shadow:0 0 20px rgba(0,246,255,.8);
        margin-bottom:15px;
      }
      p{
        font-size:1.2rem;
        max-width:700px;
        margin:0 auto 25px auto;
        color:#b8e3ff;
        text-shadow:0 0 10px rgba(0,246,255,.5);
      }
      .whatsapp{
        display:inline-block;
        background:#00f6ff;
        color:#001d3d;
        border:none;
        padding:15px 30px;
        border-radius:50px;
        font-weight:bold;
        cursor:pointer;
        text-decoration:none;
        box-shadow:0 0 20px #00f6ff, 0 0 40px rgba(0,246,255,.6);
        transition:0.3s;
      }
      .whatsapp:hover{
        background:#001d3d;
        color:#00f6ff;
        box-shadow:0 0 25px #00f6ff,0 0 50px rgba(0,246,255,.9);
      }
    `;
    if (!document.getElementById("theme")) {
      const s = document.createElement("style");
      s.id = "theme";
      s.innerHTML = css;
      document.head.appendChild(s);
    }
    AOS.init({ duration: 1200 });
  }, []);

  const wa =
    "https://wa.me/5511951562814?text=Ol%C3%A1%20M%C3%A1rcio%2C%20tenho%20interesse%20em%20seus%20servi%C3%A7os.";

  return (
    <>
      <div className="overlay"></div>
      <div className="content">
        <h1 data-aos="fade-up">Márcio Leite Developer</h1>
        <p data-aos="fade-up" data-aos-delay="200">
          🚀 Desenvolvedor de agentes de IA, automações inteligentes, websites,
          e-commerce e aplicativos.  
          <br />
          Transformo ideias em soluções futuristas!
        </p>

        <a
          href={wa}
          className="whatsapp"
          target="_blank"
          rel="noopener noreferrer"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          💬 WhatsApp
        </a>
      </div>
    </>
  );
}
